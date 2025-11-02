import { z } from "zod";

export const questionSchema = z.object({
  id: z.string(),
  question: z.string(),
  options: z.array(z.string()).length(4),
  correctAnswer: z.number().min(0).max(3),
});

export const quizSchema = z.object({
  id: z.string(),
  title: z.string(),
  questions: z.array(questionSchema),
  createdAt: z.string(),
});

export const insertQuizSchema = quizSchema.omit({ id: true, createdAt: true });

export const participantSchema = z.object({
  id: z.string(),
  name: z.string(),
  sessionId: z.string(),
  score: z.number().default(0),
  answers: z.array(z.object({
    questionId: z.string(),
    answer: z.number(),
    isCorrect: z.boolean(),
    answeredAt: z.string(),
  })).default([]),
  violations: z.number().default(0),
  joinedAt: z.string(),
});

export const insertParticipantSchema = participantSchema.omit({ 
  id: true, 
  score: true, 
  answers: true, 
  violations: true, 
  joinedAt: true 
});

export const quizSessionSchema = z.object({
  id: z.string(),
  quizId: z.string(),
  code: z.string(),
  status: z.enum(["waiting", "active", "ended"]),
  currentQuestionIndex: z.number().default(0),
  participants: z.array(z.string()).default([]),
  startedAt: z.string().optional(),
  endedAt: z.string().optional(),
  createdAt: z.string(),
});

export const insertQuizSessionSchema = quizSessionSchema.omit({ 
  id: true, 
  createdAt: true 
});

export type Question = z.infer<typeof questionSchema>;
export type Quiz = z.infer<typeof quizSchema>;
export type InsertQuiz = z.infer<typeof insertQuizSchema>;
export type Participant = z.infer<typeof participantSchema>;
export type InsertParticipant = z.infer<typeof insertParticipantSchema>;
export type QuizSession = z.infer<typeof quizSessionSchema>;
export type InsertQuizSession = z.infer<typeof insertQuizSessionSchema>;
