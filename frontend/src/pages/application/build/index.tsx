import React, { useState } from 'react';
import { Card, Typography, Button, Space, Empty } from 'antd';
import { BuildOutlined, PlusOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const ApplicationBuild = () => {
  const [loading, setLoading] = useState(false);

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <Title level={2} style={{ marginBottom: 8 }}>应用构建</Title>
        <Paragraph type="secondary">管理和构建您的应用</Paragraph>
      </div>

      <Card>
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="应用构建功能开发中"
        >
          <Button type="primary" icon={<PlusOutlined />}>
            创建应用
          </Button>
        </Empty>
      </Card>
    </div>
  );
};

export default ApplicationBuild;

