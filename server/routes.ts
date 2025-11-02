import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import {
  insertQuizSchema,
  insertParticipantSchema,
  type Quiz,
  type QuizSession,
  type Participant,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  const sessionConnections = new Map<string, Set<WebSocket>>();

  wss.on('connection', (ws: WebSocket) => {
    let currentSessionId: string | null = null;
    let currentParticipantId: string | null = null;

    ws.on('message', async (message: string) => {
      try {
        const data = JSON.parse(message.toString());

        switch (data.type) {
          case 'join_session': {
            currentSessionId = data.sessionId;
            currentParticipantId = data.participantId;
            
            if (!currentSessionId) break;
            
            if (!sessionConnections.has(currentSessionId)) {
              sessionConnections.set(currentSessionId, new Set());
            }
            sessionConnections.get(currentSessionId)!.add(ws);

            const participants = await storage.getSessionParticipants(currentSessionId);
            broadcast(currentSessionId, {
              type: 'participant_joined',
              participants: participants.length,
            });
            break;
          }

          case 'submit_answer': {
            if (!currentParticipantId || !currentSessionId) break;
            
            const participant = await storage.getParticipant(currentParticipantId);
            const session = await storage.getSession(currentSessionId);
            const quiz = session ? await storage.getQuiz(session.quizId) : null;
            
            if (!participant || !session || !quiz) break;

            const question = quiz.questions[session.currentQuestionIndex];
            const isCorrect = data.answer === question.correctAnswer;
            const newScore = isCorrect ? participant.score + 100 : participant.score;

            const updatedParticipant = await storage.updateParticipant(currentParticipantId, {
              score: newScore,
              answers: [
                ...participant.answers,
                {
                  questionId: question.id,
                  answer: data.answer,
                  isCorrect,
                  answeredAt: new Date().toISOString(),
                },
              ],
            });

            ws.send(JSON.stringify({
              type: 'answer_result',
              isCorrect,
              score: newScore,
            }));

            const allParticipants = await storage.getSessionParticipants(currentSessionId);
            broadcast(currentSessionId, {
              type: 'participants_update',
              participants: allParticipants,
            });
            break;
          }

          case 'report_violation': {
            if (!currentParticipantId) break;
            
            const participant = await storage.getParticipant(currentParticipantId);
            if (participant) {
              await storage.updateParticipant(currentParticipantId, {
                violations: participant.violations + 1,
              });
            }
            break;
          }
        }
      } catch (error) {
        console.error('WebSocket message error:', error);
      }
    });

    ws.on('close', () => {
      if (currentSessionId && sessionConnections.has(currentSessionId)) {
        sessionConnections.get(currentSessionId)!.delete(ws);
        if (sessionConnections.get(currentSessionId)!.size === 0) {
          sessionConnections.delete(currentSessionId);
        }
      }
    });
  });

  function broadcast(sessionId: string, message: any) {
    const connections = sessionConnections.get(sessionId);
    if (!connections) return;

    const messageStr = JSON.stringify(message);
    connections.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(messageStr);
      }
    });
  }

  app.post("/api/quizzes", async (req, res) => {
    try {
      const quizData = insertQuizSchema.parse(req.body);
      const quiz = await storage.createQuiz(quizData);
      res.json(quiz);
    } catch (error) {
      res.status(400).json({ error: "Invalid quiz data" });
    }
  });

  app.get("/api/quizzes", async (req, res) => {
    try {
      const quizzes = await storage.getAllQuizzes();
      res.json(quizzes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch quizzes" });
    }
  });

  app.get("/api/quizzes/:id", async (req, res) => {
    try {
      const quiz = await storage.getQuiz(req.params.id);
      if (!quiz) {
        return res.status(404).json({ error: "Quiz not found" });
      }
      res.json(quiz);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch quiz" });
    }
  });

  app.post("/api/sessions", async (req, res) => {
    try {
      const code = Math.random().toString(36).substring(2, 8).toUpperCase();
      const session = await storage.createSession({
        quizId: req.body.quizId,
        code,
        status: "waiting",
        currentQuestionIndex: 0,
        participants: [],
      });
      res.json(session);
    } catch (error) {
      res.status(400).json({ error: "Failed to create session" });
    }
  });

  app.get("/api/sessions/code/:code", async (req, res) => {
    try {
      const session = await storage.getSessionByCode(req.params.code);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch session" });
    }
  });

  app.get("/api/sessions/:id", async (req, res) => {
    try {
      const session = await storage.getSession(req.params.id);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch session" });
    }
  });

  app.patch("/api/sessions/:id", async (req, res) => {
    try {
      const session = await storage.updateSession(req.params.id, req.body);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      broadcast(req.params.id, {
        type: 'session_update',
        session,
      });

      res.json(session);
    } catch (error) {
      res.status(400).json({ error: "Failed to update session" });
    }
  });

  app.post("/api/sessions/:id/start", async (req, res) => {
    try {
      const session = await storage.updateSession(req.params.id, {
        status: "active",
        startedAt: new Date().toISOString(),
      });
      
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      broadcast(req.params.id, {
        type: 'quiz_started',
        session,
      });

      res.json(session);
    } catch (error) {
      res.status(400).json({ error: "Failed to start session" });
    }
  });

  app.post("/api/sessions/:id/next", async (req, res) => {
    try {
      const session = await storage.getSession(req.params.id);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      const quiz = await storage.getQuiz(session.quizId);
      if (!quiz) {
        return res.status(404).json({ error: "Quiz not found" });
      }

      const nextIndex = session.currentQuestionIndex + 1;
      
      if (nextIndex >= quiz.questions.length) {
        const endedSession = await storage.updateSession(req.params.id, {
          status: "ended",
          endedAt: new Date().toISOString(),
        });

        broadcast(req.params.id, {
          type: 'quiz_ended',
          session: endedSession,
        });

        return res.json(endedSession);
      }

      const updatedSession = await storage.updateSession(req.params.id, {
        currentQuestionIndex: nextIndex,
      });

      broadcast(req.params.id, {
        type: 'next_question',
        session: updatedSession,
        question: quiz.questions[nextIndex],
      });

      res.json(updatedSession);
    } catch (error) {
      res.status(400).json({ error: "Failed to advance question" });
    }
  });

  app.post("/api/participants", async (req, res) => {
    try {
      const participantData = insertParticipantSchema.parse(req.body);
      const participant = await storage.createParticipant(participantData);
      res.json(participant);
    } catch (error) {
      res.status(400).json({ error: "Failed to create participant" });
    }
  });

  app.get("/api/sessions/:id/participants", async (req, res) => {
    try {
      const participants = await storage.getSessionParticipants(req.params.id);
      res.json(participants);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch participants" });
    }
  });

  return httpServer;
}
