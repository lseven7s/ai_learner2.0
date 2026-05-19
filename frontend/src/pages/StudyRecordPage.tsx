import { useEffect, useState } from 'react'
import { Card, Row, Col, Table, Button, Modal, Form, Input, InputNumber, DatePicker, Select, Radio, Statistic, message } from 'antd'
import { PlusOutlined, ClockCircleOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { listRecords, createRecord, getStudyStats } from '@/api/record'
import { listPlans } from '@/api/plan'
import { listCourses } from '@/api/course'
import type { StudyRecord, StudyRecordRequest, StudyStats, LearningPlan, Course, StudyMood } from '@/types'

const { TextArea } = Input

const moodEmojiMap: Record<StudyMood, string> = {
  GOOD: '😊',
  NORMAL: '😐',
  BAD: '😔',
}

const moodLabelMap: Record<StudyMood, string> = {
  GOOD: '良好',
  NORMAL: '一般',
  BAD: '不佳',
}

export default function StudyRecordPage() {
  const [records, setRecords] = useState<StudyRecord[]>([])
  const [stats, setStats] = useState<StudyStats | null>(null)
  const [plans, setPlans] = useState<LearningPlan[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [form] = Form.useForm()

  const fetchData = async () => {
    try {
      const [recordsRes, statsRes, plansRes, coursesRes]: any[] = await Promise.all([
        listRecords(),
        getStudyStats(),
        listPlans(),
        listCourses(),
      ])
      setRecords(recordsRes.data || [])
      setStats(statsRes.data)
      setPlans(plansRes.data || [])
      setCourses(coursesRes.data || [])
    } catch {
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleCreate = () => {
    form.resetFields()
    setModalOpen(true)
  }

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields()
      const data: StudyRecordRequest = {
        planId: values.planId,
        courseId: values.courseId,
        studyDate: values.studyDate.format('YYYY-MM-DD'),
        durationMinutes: values.durationMinutes,
        content: values.content,
        mood: values.mood,
      }
      await createRecord(data)
      message.success('添加成功')
      setModalOpen(false)
      fetchData()
    } catch {
    }
  }

  const columns = [
    {
      title: '学习日期',
      dataIndex: 'studyDate',
      key: 'studyDate',
    },
    {
      title: '关联计划',
      dataIndex: 'planTitle',
      key: 'planTitle',
      render: (text: string) => text || '-',
    },
    {
      title: '关联课程',
      dataIndex: 'courseTitle',
      key: 'courseTitle',
      render: (text: string) => text || '-',
    },
    {
      title: '学习时长(分钟)',
      dataIndex: 'durationMinutes',
      key: 'durationMinutes',
    },
    {
      title: '学习内容',
      dataIndex: 'content',
      key: 'content',
      ellipsis: true,
    },
    {
      title: '学习心情',
      dataIndex: 'mood',
      key: 'mood',
      render: (mood: StudyMood) => `${moodEmojiMap[mood]} ${moodLabelMap[mood]}`,
    },
  ]

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>学习记录</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          添加记录
        </Button>
      </div>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <Card>
            <Statistic
              title="总学习时长(分钟)"
              value={stats?.totalMinutes || 0}
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="学习天数"
              value={stats?.totalDays || 0}
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="平均每日(分钟)"
              value={stats?.averageMinutesPerDay || 0}
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Card>
        <Table
          columns={columns}
          dataSource={records}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title="添加学习记录"
        open={modalOpen}
        onOk={handleModalOk}
        onCancel={() => setModalOpen(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="planId" label="关联计划">
            <Select allowClear placeholder="选择关联计划">
              {plans.map((plan) => (
                <Select.Option key={plan.id} value={plan.id}>
                  {plan.title}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="courseId" label="关联课程">
            <Select allowClear placeholder="选择关联课程">
              {courses.map((course) => (
                <Select.Option key={course.id} value={course.id}>
                  {course.title}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="studyDate" label="学习日期" rules={[{ required: true, message: '请选择学习日期' }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="durationMinutes" label="学习时长(分钟)" rules={[{ required: true, message: '请输入学习时长' }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="content" label="学习内容" rules={[{ required: true, message: '请输入学习内容' }]}>
            <TextArea rows={3} />
          </Form.Item>
          <Form.Item name="mood" label="学习心情" rules={[{ required: true, message: '请选择学习心情' }]}>
            <Radio.Group>
              <Radio value="GOOD">😊 良好</Radio>
              <Radio value="NORMAL">😐 一般</Radio>
              <Radio value="BAD">😔 不佳</Radio>
            </Radio.Group>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
