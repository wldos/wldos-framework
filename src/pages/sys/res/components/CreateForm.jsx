import React from 'react';
import { Modal } from 'antd';

const CreateForm = (props) => {
  const { modalVisible, onCancel } = props;
  return (
    <Modal
      width={640}
      bodyStyle={{
        height: '500px',
        overflowX: 'hidden',
        overflowY: 'auto'
      }}
      destroyOnClose
      title="新建资源"
      visible={modalVisible}
      onCancel={() => onCancel()}
      footer={null}
    >
      {props.children}
    </Modal>
  );
};

export default CreateForm;
