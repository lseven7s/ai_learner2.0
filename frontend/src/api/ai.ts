import request from './request'
import type { AiPlanRequest, ChatRequest, ChatResponse, LearningPlan, Result } from '@/types'

export function generatePlan(data: AiPlanRequest) {
  return request.post<Result<LearningPlan>>('/ai/plan', data)
}

export function chatWithAi(data: ChatRequest) {
  return request.post<Result<ChatResponse>>('/ai/chat', data)
}
