import React, {useEffect, useRef, useState} from 'react';
import {
  Button,
  Divider,
  Form,
  message,
  Modal, Select, TreeSelect,
} from 'antd';
import styles from "@/pages/book/create/components/Step2/index.less";
import {fetchEnumMap} from "@/pages/book/create/service";
import {
  formContent,
  picHandle,
  picModal
} from "@/pages/book/create/components/Step2";
import {fetchEnumPubType} from "@/services/enum";

const { SHOW_PARENT } = TreeSelect;

let blobFile = null;

const formLayout = {
  labelCol: {
    span: 5,
  },
  wrapperCol: {
    span: 19,
  },
};

const UpdateForm = (props) => {
  const [form] = Form.useForm();
  const {
    onSubmit: updateBook,
    onCancel: handleUpdateModalVisible,
    updateModalVisible,
    values,
    categories,
    tagData,
  } = props;
  const [coverUrl, setCoverUrl] = useState(undefined);
  const [pic1Url, setPic1Url] = useState(undefined);
  const [pic2Url, setPic2Url] = useState(undefined);
  const [pic3Url, setPic3Url] = useState(undefined);
  const [pic4Url, setPic4Url] = useState(undefined);
  const [aspect, setAspect] = useState(1);
  const [rewardStatus, setReward] = useState(false);
  const cropRef = useRef(null);
  const [cropVisible, setCropVisible] = useState(false);
  const [cropSrc, setCropSrc] = useState('');
  const [type, setFileType] = useState(undefined);
  const [pubTypeOptions, setPubType] = useState([]);
  const [privacyEnum, setPrivacy] = useState({});
  const [termValue, setTermValue] = useState([]);
  const [tagValue, setTagValue] = useState([]);

  useEffect(async () => {
    const resData = await fetchEnumMap();
    if (resData?.data) {
      setPrivacy(resData.data);
    }

    const res = await fetchEnumPubType();
    if (res?.data) {
      setPubType(res.data);
    }

    const {cover, mainPic1, mainPic2, mainPic3, mainPic4, ossUrl} = values;
    if (ossUrl) {
      if (cover)
        setCoverUrl(`${ossUrl}${cover}`);
      if (mainPic1)
        setPic1Url(`${ossUrl}${mainPic1}`);
      if (mainPic2)
        setPic2Url(`${ossUrl}${mainPic2}`);
      if (mainPic3)
        setPic3Url(`${ossUrl}${mainPic3}`);
      if (mainPic4)
        setPic4Url(`${ossUrl}${mainPic4}`);
    }
  }, []);

  const { validateFields } = form;

  // 设置裁切比例
  const setAspectRatio = (e) => {
    cropRef.current.cropper.setAspectRatio(e.target.value);
  };

  // 设置旋转角度
  const setRotateTo = (value) => {
    cropRef.current.cropper.rotate(value);
  };

  // 确认裁切
  const saveCropper = (ftype) => { // 函数组件请使用useRef ref，类组件使用onInitialized,注意两种方式函数引用链不同
    cropRef.current.cropper.getCroppedCanvas().toBlob((blob) => {
      blobFile = blob;
    }, ftype || 'image/png');
  };

  const beforeUp = (file, asp) => {
    const isGt50K = file.size / 1024 / 1024 > 12;
    if (isGt50K) {
      return message.error('图片大小超限').then(() => false);
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (e) => {
      setAspect(asp);
      setCropSrc(e.target.result);
      setCropVisible(true);
      setFileType(file.type);
    };

    // eslint-disable-next-line no-unused-vars
    return new Promise((resolve, reject) => {
      const itv = setInterval(() => {
        if (blobFile) {// 异步监听
          blobFile.uid = file.uid;
          blobFile.name = file.name;
          // 持续上传
          resolve(blobFile);
          setCropVisible(false);
          blobFile = null;
          window.clearInterval(itv);
        }
      }, 100);
    });
  };

  const handleChange = (info, index) => {
    const {file: {status, response}} = info;

    if (status === 'done') {
      message.success(`上传成功！`, 1).then(() => {
        const {data: {url, path}} = response;
        if (index === 1) {
          setCoverUrl(url?? undefined);
          if (path)
            form.setFieldsValue({cover: path?? ''});
        }else if (index === 2) {
          setPic1Url(url?? undefined);
          if (path)
            form.setFieldsValue({mainPic1: path?? ''});
        }else if (index === 3) {
          setPic2Url(url?? undefined);
          if (path)
            form.setFieldsValue({mainPic2: path?? ''});
        }else if (index === 4) {
          setPic3Url(url?? undefined);
          if (path)
            form.setFieldsValue({mainPic3: path?? ''});
        }else {
          setPic4Url(url?? undefined);
          if (path)
            form.setFieldsValue({mainPic4: path?? ''});
        }
      });
    } else if (status === 'error') {
      message.error(`上传失败！`, 2).then();
    }
  };
  const mainCover = {xs: 24, sm: 24, md: 24, lg: 24, xl: 24,};
  const main = {xs: 24, sm: 24, md: 12, lg: 12, xl: 12,};

  const handleNext = async () => {
    const formValues = await validateFields();

    const {geographic = {}, ...otherValues} = formValues;
    const fieldsValue = {
      province: geographic?.province?.key?? '',
      city: geographic?.city?.key?? '',
      ...otherValues
    }
    const value = {...values, ...fieldsValue};
    updateBook(value);
  };

  const typeProps = {
    treeData: categories?? [],
    showSearch: true,
    value: termValue,
    onChange: setTermValue,
    treeCheckable: true,
    treeDefaultExpandAll: true,
    treeLine: true,
    treeCheckStrictly: true,
    showCheckedStrategy: SHOW_PARENT,
    placeholder: '请选择',
    treeNodeFilterProp: "title",
    style: { width: '100%',},
  };

  const tagProps = {
    value: tagValue,
    onChange: setTagValue,
    placeholder: '设置标签',
    style: {
      width: '100%',
    },
    options: tagData,
  }

  const renderContent = () => {
    return (
      <>
        <div className={styles.baseView}>
          <div className={styles.left}>
            <Form
              {...formLayout}
              form={form}
              layout="horizontal"
              className={styles.stepForm}
              hideRequiredMark
              initialValues={values}
            >
              <Form.Item label="发布类型" name="pubType"
                rules={[{
                  required: true,
                  message: '请选择发布类型',
                },]}
              >
                <Select
                  style={{
                    width: '100%',
                  }}
                  filterOption={(input, option) =>
                    option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                  }
                  options={pubTypeOptions}
                >
                </Select>
              </Form.Item>
              {formContent(privacyEnum, rewardStatus, setReward, typeProps, tagProps)}
            </Form>
          </div>
          <div className={styles.right}>
            {picHandle(mainCover, coverUrl, beforeUp, handleChange, main, pic1Url, pic2Url, pic3Url, pic4Url)}
          </div>
        </div>
        <Divider
          style={{
            margin: '40px 0 24px',
          }}
        />
        <div className={styles.desc}>
          <h3>说明</h3>
          <p>
            需要上传封面图和主图，如果不上传，会展示默认封面，默认封面不具备显著特征不易被识别，主图至少上传一张。
          </p>
        </div>
        {picModal(cropVisible, setCropVisible, cropRef, cropSrc, aspect, setAspectRatio, setRotateTo, saveCropper, type)}
      </>
    );
  };

  const renderFooter = () =>
    (
      <>
        <Button onClick={() => handleUpdateModalVisible(false, values)}>取消</Button>
        <Button type="primary" onClick={() => handleNext()}>提交</Button>
      </>
    );

  return (
    <Modal centered={false}
      width="fit-content"
      destroyOnClose
      title="作品配置"
      visible={updateModalVisible}
      footer={renderFooter()}
      onCancel={() => handleUpdateModalVisible()}
    >
      {renderContent()}
    </Modal>
  );
};

export default UpdateForm;