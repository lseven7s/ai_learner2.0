import request from './request'
import type { Course, CourseRequest, Result } from '@/types'

export function createCourse(data: CourseRequest) {
  return request.post<Result<Course>>('/courses', data)
}

export function updateCourse(id: number, data: CourseRequest) {
  return request.put<Result<Course>>(`/courses/${id}`, data)
}

export function deleteCourse(id: number) {
  return request.delete<Result<null>>(`/courses/${id}`)
}

export function getCourse(id: number) {
  return request.get<Result<Course>>(`/courses/${id}`)
}

export function listCourses() {
  return request.get<Result<Course[]>>('/courses')
}
