import { useEffect, useState } from 'react'
import { Card, Row, Col, Tag, Button, Modal, Form, Input, DatePicker, Select, message, Popconfirm } from 'antd'
import { PlusOutlined, RobotOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { listPlans, createPlan, updatePlan, deletePlan, generateAiPlan } from '@/api/plan'
import type { LearningPlan, LearningPlanRequest, AiPlanRequest, PlanStatus } from '@/types'

const { TextArea } = Input
const { RangePicker } = DatePicker

const statusColorMap: Record<PlanStatus, string> = {
  DRAFT: 'default',
  IN_PROGRESS: 'processing',
  COMPLETED: 'success',
  ABANDONED: 'error',
}

const statusLabelMap: Record<PlanStatus, string> = {
  DRAFT: '草稿',
  IN_PROGRESS: '进行中',
  COMPLETED: '已完成',
  ABANDONED: '已放弃',
}

export default function LearningPlanPage() {
  const [plans, setPlans] = useState<LearningPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [aiModalOpen, setAiModalOpen] = useState(false)
  const [editingPlan, setEditingPlan] = useState<LearningPlan | null>(null)
  const [aiResult, setAiResult] = useState<LearningPlan | null>(null)
  const [form] = Form.useForm()
  const [aiForm] = Form.useForm()

  const fetchPlans = async () => {
    try {
      const res: any = await listPlans()
      setPlans(res.data || [])
    } catch {
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPlans()
  }, [])

  const handleCreate = () => {
    setEditingPlan(null)
    form.resetFields()
    setModalOpen(true)
  }

  const handleEdit = (plan: LearningPlan) => {
    setEditingPlan(plan)
    form.setFieldsValue({
      title: plan.title,
      description: plan.description,
      dateRange: [dayjs(plan.startDate), dayjs(plan.endDate)],
      status: plan.status,
    })
    setModalOpen(true)
  }

  const handleDelete = async (id: number) => {
    try {
      await deletePlan(id)
      message.success('删除成功')
      fetchPlans()
    } catch {
    }
  }

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields()
      const data: LearningPlanRequest = {
        title: values.title,
        description: values.description,
        startDate: values.dateRange[0].format('YYYY-MM-DD'),
        endDate: values.dateRange[1].format('YYYY-MM-DD'),
        status: values.status,
      }
      if (editingPlan) {
        await updatePlan(editingPlan.id, data)
        message.success('更新成功')
      } else {
        await createPlan(data)
        message.success('创建成功')
      }
      setModalOpen(false)
      fetchPlans()
    } catch {
    }
  }

  const handleAiGenerate = async () => {
    try {
      const values = await aiForm.validateFields()
      const data: AiPlanRequest = {
        subject: values.subject,
        duration: values.duration,
        level: values.level,
        goals: values.goals,
      }
      const res: any = await generateAiPlan(data)
      setAiResult(res.data)
      message.success('AI计划生成成功')
    } catch {
    }
  }

  const handleAiConfirm = async () => {
    if (!aiResult) return
    try {
      const data: LearningPlanRequest = {
        title: aiResult.title,
        description: aiResult.description,
        startDate: aiResult.startDate,
        endDate: aiResult.endDate,
        status: aiResult.status as PlanStatus,
      }
      await createPlan(data)
      message.success('AI计划已创建')
      setAiModalOpen(false)
      setAiResult(null)
      aiForm.resetFields()
      fetchPlans()
    } catch {
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>学习计划管理</h2>
        <div>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate} style={{ marginRight: 8 }}>
            新建计划
          </Button>
          <Button icon={<RobotOutlined />} onClick={() => { setAiResult(null); aiForm.resetFields(); setAiModalOpen(true) }}>
            AI生成计划
          </Button>
        </div>
      </div>

      <Row gutter={[16, 16]}>
        {plans.map((plan) => (
          <Col span={8} key={plan.id}>
            <Card
              title={plan.title}
              extra={
                <div>
                  <Button type="text" icon={<EditOutlined />} onClick={() => handleEdit(plan)} />
                  <Popconfirm title="确定删除？" onConfirm={() => handleDelete(plan.id)}>
                    <Button type="text" danger icon={<DeleteOutlined />} />
                  </Popconfirm>
                </div>
              }
            >
              <p style={{ marginBottom: 8 }}>{plan.description}</p>
              <p style={{ marginBottom: 8, color: '#999', fontSize: 12 }}>
                {plan.startDate} ~ {plan.endDate}
              </p>
              <Tag color={statusColorMap[plan.status]}>{statusLabelMap[plan.status]}</Tag>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title={editingPlan ? '编辑计划' : '新建计划'}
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
          <Form.Item name="dateRange" label="日期范围" rules={[{ required: true, message: '请选择日期范围' }]}>
            <RangePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="status" label="状态" rules={[{ required: true, message: '请选择状态' }]}>
            <Select>
              <Select.Option value="DRAFT">草稿</Select.Option>
              <Select.Option value="IN_PROGRESS">进行中</Select.Option>
              <Select.Option value="COMPLETED">已完成</Select.Option>
              <Select.Option value="ABANDONED">已放弃</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="AI生成学习计划"
        open={aiModalOpen}
        onCancel={() => { setAiModalOpen(false); setAiResult(null) }}
        footer={aiResult ? [
          <Button key="cancel" onClick={() => { setAiModalOpen(false); setAiResult(null) }}>取消</Button>,
          <Button key="confirm" type="primary" onClick={handleAiConfirm}>确认创建</Button>,
        ] : [
          <Button key="cancel" onClick={() => setAiModalOpen(false)}>取消</Button>,
          <Button key="generate" type="primary" onClick={handleAiGenerate}>生成计划</Button>,
        ]}
        destroyOnClose
      >
        {aiResult ? (
          <div>
            <h3>{aiResult.title}</h3>
            <p>{aiResult.description}</p>
            <p style={{ color: '#999' }}>{aiResult.startDate} ~ {aiResult.endDate}</p>
          </div>
        ) : (
          <Form form={aiForm} layout="vertical">
            <Form.Item name="subject" label="学习科目" rules={[{ required: true, message: '请输入学习科目' }]}>
              <Input />
            </Form.Item>
            <Form.Item name="duration" label="学习时长" rules={[{ required: true, message: '请输入学习时长' }]}>
              <Input placeholder="如：2周、1个月" />
            </Form.Item>
            <Form.Item name="level" label="难度级别" rules={[{ required: true, message: '请选择难度级别' }]}>
              <Select>
                <Select.Option value="BEGINNER">入门</Select.Option>
                <Select.Option value="INTERMEDIATE">中级</Select.Option>
                <Select.Option value="ADVANCED">高级</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item name="goals" label="学习目标" rules={[{ required: true, message: '请输入学习目标' }]}>
              <TextArea rows={3} />
            </Form.Item>
          </Form>
        )}
      </Modal>
    </div>
  )
}
