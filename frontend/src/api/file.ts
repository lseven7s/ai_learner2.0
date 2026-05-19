import request from './request'
import type { Result } from '@/types'

export function uploadFile(file: File) {
  const formData = new FormData()
  formData.append('file', file)
  return request.post<Result<{ filename: string; url: string }>>('/files/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}

export function getFileUrl(filename: string) {
  return `/api/files/${filename}`
}
