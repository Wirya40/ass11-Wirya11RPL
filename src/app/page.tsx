'use client';

import React from 'react';
import { Row, Col } from 'antd';

const GridQuiz = () => {
  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ textAlign: 'center' }}>Ant Design Grid Quiz</h1>
      <Row gutter={16}>
        <Col xs={24} md={6}>
          <div style={styles.column}>Column 1</div>
        </Col>
        <Col xs={24} md={6}>
          <div style={styles.column}>Column 2</div>
        </Col>
        <Col xs={24} md={6}>
          <div style={styles.column}>Column 3</div>
        </Col>
        <Col xs={24} md={6}>
          <div style={styles.column}>Column 4</div>
        </Col>
      </Row>
    </div>
  );
};

const styles = {
  column: {
    backgroundColor: '#1890ff',
    color: '#fff',
    padding: '20px',
    textAlign: 'center',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 500,
  } as React.CSSProperties,
};

export default GridQuiz;
