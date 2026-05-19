import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Row, Col, Statistic, List, Button, Spin } from 'antd'
import {
  CheckCircleOutlined,
  BookOutlined,
  ClockCircleOutlined,
  FireOutlined,
  RobotOutlined,
} from '@ant-design/icons'
import { listPlans } from '@/api/plan'
import { listCourses } from '@/api/course'
import { listRecords, getStudyStats } from '@/api/record'
import type { LearningPlan, Course, StudyRecord, StudyStats } from '@/types'

export default function DashboardPage() {
  const [plans, setPlans] = useState<LearningPlan[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [records, setRecords] = useState<StudyRecord[]>([])
  const [stats, setStats] = useState<StudyStats | null>(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [plansRes, coursesRes, recordsRes, statsRes]: any[] = await Promise.all([
          listPlans(),
          listCourses(),
          listRecords(),
          getStudyStats(),
        ])
        setPlans(plansRes.data || [])
        setCourses(coursesRes.data || [])
        setRecords((recordsRes.data || []).slice(0, 5))
        setStats(statsRes.data)
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: 100 }}>
        <Spin size="large" />
      </div>
    )
  }

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="学习计划数"
              value={plans.length}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="课程数"
              value={courses.length}
              prefix={<BookOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="学习时长(分钟)"
              value={stats?.totalMinutes || 0}
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="学习天数"
              value={stats?.totalDays || 0}
              prefix={<FireOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={16}>
          <Card title="最近学习记录">
            <List
              dataSource={records}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    title={item.content}
                    description={`${item.studyDate} | 学习时长: ${item.durationMinutes}分钟`}
                  />
                </List.Item>
              )}
              locale={{ emptyText: '暂无学习记录' }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="AI学习助手">
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <RobotOutlined style={{ fontSize: 48, color: '#1890ff', marginBottom: 16 }} />
              <p style={{ marginBottom: 16 }}>让AI帮你制定个性化学习计划</p>
              <Button
                type="primary"
                size="large"
                icon={<RobotOutlined />}
                onClick={() => navigate('/plans')}
              >
                生成学习计划
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  )
}
