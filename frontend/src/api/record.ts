import request from './request'
import type { StudyRecord, StudyRecordRequest, StudyStats, Result } from '@/types'

export function createRecord(data: StudyRecordRequest) {
  return request.post<Result<StudyRecord>>('/records', data)
}

export function getRecord(id: number) {
  return request.get<Result<StudyRecord>>(`/records/${id}`)
}

export function listRecords(params?: Record<string, any>) {
  return request.get<Result<StudyRecord[]>>('/records', { params })
}

export function getStudyStats() {
  return request.get<Result<StudyStats>>('/records/stats')
}
