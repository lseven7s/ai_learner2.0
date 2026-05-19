import { useEffect, useState } from 'react'
import { Card, Form, Input, Button, Descriptions, message, Divider } from 'antd'
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons'
import { getUserInfo, updateUserInfo } from '@/api/auth'
import { useAuthStore } from '@/store/useAuthStore'
import type { User } from '@/types'

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null)
  const [editing, setEditing] = useState(false)
  const [form] = Form.useForm()
  const { setUser: setStoreUser } = useAuthStore()

  const fetchUser = async () => {
    try {
      const res: any = await getUserInfo()
      setUser(res.data)
      setStoreUser(res.data)
    } catch {
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])

  const handleEdit = () => {
    if (user) {
      form.setFieldsValue({
        nickname: user.nickname,
        email: user.email,
      })
    }
    setEditing(true)
  }

  const handleSave = async () => {
    try {
      const values = await form.validateFields()
      await updateUserInfo(values)
      message.success('更新成功')
      setEditing(false)
      fetchUser()
    } catch {
    }
  }

  if (!user) return null

  return (
    <div>
      <Card title="用户信息" style={{ marginBottom: 24 }}>
        {!editing ? (
          <>
            <Descriptions column={1}>
              <Descriptions.Item label="用户名">{user.username}</Descriptions.Item>
              <Descriptions.Item label="昵称">{user.nickname || '-'}</Descriptions.Item>
              <Descriptions.Item label="邮箱">{user.email || '-'}</Descriptions.Item>
            </Descriptions>
            <Button type="primary" onClick={handleEdit} style={{ marginTop: 16 }}>
              编辑信息
            </Button>
          </>
        ) : (
          <Form form={form} layout="vertical">
            <Form.Item name="nickname" label="昵称">
              <Input prefix={<UserOutlined />} />
            </Form.Item>
            <Form.Item
              name="email"
              label="邮箱"
              rules={[{ type: 'email', message: '请输入有效的邮箱地址' }]}
            >
              <Input prefix={<MailOutlined />} />
            </Form.Item>
            <Form.Item>
              <Button type="primary" onClick={handleSave} style={{ marginRight: 8 }}>
                保存
              </Button>
              <Button onClick={() => setEditing(false)}>取消</Button>
            </Form.Item>
          </Form>
        )}
      </Card>

      <Card title="修改密码">
        <Form layout="vertical">
          <Form.Item label="当前密码">
            <Input.Password prefix={<LockOutlined />} disabled placeholder="功能开发中" />
          </Form.Item>
          <Form.Item label="新密码">
            <Input.Password prefix={<LockOutlined />} disabled placeholder="功能开发中" />
          </Form.Item>
          <Form.Item label="确认新密码">
            <Input.Password prefix={<LockOutlined />} disabled placeholder="功能开发中" />
          </Form.Item>
          <Button type="primary" disabled>
            修改密码
          </Button>
        </Form>
      </Card>
    </div>
  )
}
