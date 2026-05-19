import { useEffect, useState } from 'react'
import { Card, Row, Col, Tag, Button, Modal, Form, Input, Select, message, Popconfirm } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { listCourses, createCourse, updateCourse, deleteCourse } from '@/api/course'
import type { Course, CourseRequest, CourseStatus } from '@/types'

const { TextArea } = Input

const statusColorMap: Record<CourseStatus, string> = {
  WANT_TO_LEARN: 'warning',
  LEARNING: 'processing',
  COMPLETED: 'success',
}

const statusLabelMap: Record<CourseStatus, string> = {
  WANT_TO_LEARN: '想学',
  LEARNING: '学习中',
  COMPLETED: '已完成',
}

export default function CoursePage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)
  const [form] = Form.useForm()

  const fetchCourses = async () => {
    try {
      const res: any = await listCourses()
      setCourses(res.data || [])
    } catch {
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCourses()
  }, [])

  const handleCreate = () => {
    setEditingCourse(null)
    form.resetFields()
    setModalOpen(true)
  }

  const handleEdit = (course: Course) => {
    setEditingCourse(course)
    form.setFieldsValue({
      title: course.title,
      description: course.description,
      category: course.category,
      status: course.status,
    })
    setModalOpen(true)
  }

  const handleDelete = async (id: number) => {
    try {
      await deleteCourse(id)
      message.success('删除成功')
      fetchCourses()
    } catch {
    }
  }

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields()
      const data: CourseRequest = {
        title: values.title,
        description: values.description,
        category: values.category,
        status: values.status,
      }
      if (editingCourse) {
        await updateCourse(editingCourse.id, data)
        message.success('更新成功')
      } else {
        await createCourse(data)
        message.success('创建成功')
      }
      setModalOpen(false)
      fetchCourses()
    } catch {
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>课程资源</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          添加课程
        </Button>
      </div>

      <Row gutter={[16, 16]}>
        {courses.map((course) => (
          <Col span={8} key={course.id}>
            <Card
              title={course.title}
              extra={
                <div>
                  <Button type="text" icon={<EditOutlined />} onClick={() => handleEdit(course)} />
                  <Popconfirm title="确定删除？" onConfirm={() => handleDelete(course.id)}>
                    <Button type="text" danger icon={<DeleteOutlined />} />
                  </Popconfirm>
                </div>
              }
            >
              <p style={{ marginBottom: 8 }}>{course.description}</p>
              <p style={{ marginBottom: 8, color: '#999', fontSize: 12 }}>分类：{course.category}</p>
              <Tag color={statusColorMap[course.status]}>{statusLabelMap[course.status]}</Tag>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title={editingCourse ? '编辑课程' : '添加课程'}
        open={modalOpen}
        onOk={handleModalOk}
        onCancel={() => setModalOpen(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="标题" rules={[{ required: true, message: '请输入标题' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <TextArea rows={3} />
          </Form.Item>
          <Form.Item name="category" label="分类" rules={[{ required: true, message: '请输入分类' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="status" label="状态" rules={[{ required: true, message: '请选择状态' }]}>
            <Select>
              <Select.Option value="WANT_TO_LEARN">想学</Select.Option>
              <Select.Option value="LEARNING">学习中</Select.Option>
              <Select.Option value="COMPLETED">已完成</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
