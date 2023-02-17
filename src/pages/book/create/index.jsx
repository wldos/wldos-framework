import React, { useState, useEffect } from 'react';
import { Card, Steps } from 'antd';
import { PageContainer } from '@ant-design/pro-layout';
import { connect } from 'umi';
import Step1 from './components/Step1';
import Step2 from './components/Step2';
import Step3 from './components/Step3';
import Step4 from './components/Step4';
import styles from './style.less';
import {genTdkCrumbs} from "@/utils/utils";

const { Step } = Steps;

const getCurrentStepAndComponent = (current) => {
  switch (current) {
    case 'info':
      return {
        step: 1,
        component: <Step2 />,
      };

    case 'content':
      return {
        step: 2,
        component: <Step3 />,
      };

    case 'result':
      return {
        step: 3,
        component: <Step4 />,
      };

    case 'category':
    default:
      return {
        step: 0,
        component: <Step1 />,
      };
  }
};

const StepForm = ({ current, dispatch }) => {
    // useState初始值为Step1组件，接收状态的变量名为stepComponent，改变状态的方法名为setXXx
  const [stepComponent, setStepComponent] = useState(<Step1 />);
  const [currentStep, setCurrentStep] = useState(0);
  useEffect(() => {
    const { step, component } = getCurrentStepAndComponent(current);
    setCurrentStep(step);
    setStepComponent(component);
    const crumbs = {seoCrumbs: {title: '发布信息', description: '', keywords: '', crumbs: []}};
    genTdkCrumbs(crumbs, dispatch, undefined,  '');
  }, [current]); // 只要[current]不变，不会再次执行里面的操作
  return (
    <PageContainer title="发布信息" content="选择分类，填写信息并发布。" breadcrumb={false}>
      <Card bordered={false}>
        <>
          <Steps current={currentStep} className={styles.steps}>
            <Step title="选择分类" />
            <Step title="填写信息" />
            <Step title="描述详情" />
            <Step title="发布信息" />
          </Steps>
          {stepComponent}
        </>
      </Card>
    </PageContainer>
  );
};

export default connect(({ bookInfo }) => ({
  current: bookInfo.current,
}))(StepForm);
