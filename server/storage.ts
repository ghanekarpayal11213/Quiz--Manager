import {
  type Quiz,
  type InsertQuiz,
  type QuizSession,
  type InsertQuizSession,
  type Participant,
  type InsertParticipant,
} from "@shared/schema";
import { Redis } from "@upstash/redis";
import { randomUUID } from "crypto";

export interface IStorage {
  createQuiz(quiz: InsertQuiz): Promise<Quiz>;
  getQuiz(id: string): Promise<Quiz | null>;
  getAllQuizzes(): Promise<Quiz[]>;
  deleteQuiz(id: string): Promise<boolean>;

  createSession(session: InsertQuizSession): Promise<QuizSession>;
  getSession(id: string): Promise<QuizSession | null>;
  getSessionByCode(code: string): Promise<QuizSession | null>;
  updateSession(id: string, updates: Partial<QuizSession>): Promise<QuizSession | null>;
  getAllActiveSessions(): Promise<QuizSession[]>;
  deleteSession(id: string): Promise<boolean>;

  createParticipant(participant: InsertParticipant): Promise<Participant>;
  getParticipant(id: string): Promise<Participant | null>;
  getSessionParticipants(sessionId: string): Promise<Participant[]>;
  updateParticipant(id: string, updates: Partial<Participant>): Promise<Participant | null>;
  deleteParticipant(id: string): Promise<boolean>;
}

export class RedisStorage implements IStorage {
  private redis: Redis;

  constructor() {
    this.redis = Redis.fromEnv();
  }

  async createQuiz(insertQuiz: InsertQuiz): Promise<Quiz> {
    const id = randomUUID();
    const quiz: Quiz = {
      ...insertQuiz,
      id,
      createdAt: new Date().toISOString(),
    };
    await this.redis.set(`quiz:${id}`, JSON.stringify(quiz));
    await this.redis.zadd("quizzes", { score: Date.now(), member: id });
    return quiz;
  }

  async getQuiz(id: string): Promise<Quiz | null> {
    const data = await this.redis.get<string>(`quiz:${id}`);
    return data ? JSON.parse(data) : null;
  }

  async getAllQuizzes(): Promise<Quiz[]> {
    const quizIds = await this.redis.zrange("quizzes", 0, -1);
    const quizzes = await Promise.all(
      quizIds.map((id) => this.getQuiz(id as string))
    );
    return quizzes.filter((q): q is Quiz => q !== null);
  }

  async deleteQuiz(id: string): Promise<boolean> {
    await this.redis.del(`quiz:${id}`);
    await this.redis.zrem("quizzes", id);
    return true;
  }

  async createSession(insertSession: InsertQuizSession): Promise<QuizSession> {
    const id = randomUUID();
    const session: QuizSession = {
      ...insertSession,
      id,
      createdAt: new Date().toISOString(),
    };
    await this.redis.set(`session:${id}`, JSON.stringify(session));
    await this.redis.set(`session:code:${session.code}`, id);
    await this.redis.zadd("sessions:active", { score: Date.now(), member: id });
    return session;
  }

  async getSession(id: string): Promise<QuizSession | null> {
    const data = await this.redis.get<string>(`session:${id}`);
    return data ? JSON.parse(data) : null;
  }

  async getSessionByCode(code: string): Promise<QuizSession | null> {
    const sessionId = await this.redis.get<string>(`session:code:${code}`);
    if (!sessionId) return null;
    return this.getSession(sessionId);
  }

  async updateSession(id: string, updates: Partial<QuizSession>): Promise<QuizSession | null> {
    const session = await this.getSession(id);
    if (!session) return null;
    const updated = { ...session, ...updates };
    await this.redis.set(`session:${id}`, JSON.stringify(updated));
    return updated;
  }

  async getAllActiveSessions(): Promise<QuizSession[]> {
    const sessionIds = await this.redis.zrange("sessions:active", 0, -1);
    const sessions = await Promise.all(
      sessionIds.map((id) => this.getSession(id as string))
    );
    return sessions.filter((s): s is QuizSession => s !== null && s.status !== "ended");
  }

  async deleteSession(id: string): Promise<boolean> {
    const session = await this.getSession(id);
    if (session) {
      await this.redis.del(`session:code:${session.code}`);
    }
    await this.redis.del(`session:${id}`);
    await this.redis.zrem("sessions:active", id);
    return true;
  }

  async createParticipant(insertParticipant: InsertParticipant): Promise<Participant> {
    const id = randomUUID();
    const participant: Participant = {
      ...insertParticipant,
      id,
      score: 0,
      answers: [],
      violations: 0,
      joinedAt: new Date().toISOString(),
    };
    await this.redis.set(`participant:${id}`, JSON.stringify(participant));
    await this.redis.sadd(`session:${participant.sessionId}:participants`, id);
    return participant;
  }

  async getParticipant(id: string): Promise<Participant | null> {
    const data = await this.redis.get<string>(`participant:${id}`);
    return data ? JSON.parse(data) : null;
  }

  async getSessionParticipants(sessionId: string): Promise<Participant[]> {
    const participantIds = await this.redis.smembers(`session:${sessionId}:participants`);
    const participants = await Promise.all(
      participantIds.map((id) => this.getParticipant(id as string))
    );
    return participants.filter((p): p is Participant => p !== null);
  }

  async updateParticipant(id: string, updates: Partial<Participant>): Promise<Participant | null> {
    const participant = await this.getParticipant(id);
    if (!participant) return null;
    const updated = { ...participant, ...updates };
    await this.redis.set(`participant:${id}`, JSON.stringify(updated));
    return updated;
  }

  async deleteParticipant(id: string): Promise<boolean> {
    const participant = await this.getParticipant(id);
    if (participant) {
      await this.redis.srem(`session:${participant.sessionId}:participants`, id);
    }
    await this.redis.del(`participant:${id}`);
    return true;
  }
}

export const storage = new RedisStorage();
