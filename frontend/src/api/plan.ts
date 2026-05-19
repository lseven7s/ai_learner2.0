import request from './request'
import type { LearningPlan, LearningPlanRequest, AiPlanRequest, Result } from '@/types'

export function createPlan(data: LearningPlanRequest) {
  return request.post<Result<LearningPlan>>('/plans', data)
}

export function updatePlan(id: number, data: LearningPlanRequest) {
  return request.put<Result<LearningPlan>>(`/plans/${id}`, data)
}

export function deletePlan(id: number) {
  return request.delete<Result<null>>(`/plans/${id}`)
}

export function getPlan(id: number) {
  return request.get<Result<LearningPlan>>(`/plans/${id}`)
}

export function listPlans() {
  return request.get<Result<LearningPlan[]>>('/plans')
}

export function generateAiPlan(data: AiPlanRequest) {
  return request.post<Result<LearningPlan>>('/plans/generate', data)
}
