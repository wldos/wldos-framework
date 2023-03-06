import {
  LockTwoTone,
  MailTwoTone,
  MobileTwoTone,
  UserOutlined,
} from '@ant-design/icons';
import {Alert, message, Space, Tabs} from 'antd';
import React, {useEffect, useState} from 'react';
import ProForm, {
  ProFormCaptcha,
  ProFormCheckbox,
  ProFormText
} from '@ant-design/pro-form';
import {connect, FormattedMessage, history, useIntl, Link} from 'umi';
import styles from './index.less';
import {encryptByAES, getPageQuery} from "@/utils/utils";
import VerifyCode from "@/pages/user/components/VerifyCode";
import {queryCurrent} from "@/services/user";
import {checkCaptcha, queryCaptchaMobile} from "@/services/login";
import qq from "@/assets/qq-icon.svg";
import wb from "@/assets/weibo-icon.svg";
import wx from "@/assets/weixin-icon.svg";

const LoginMessage = ({content}) => {
  return (<Alert
    style={{
      marginBottom: 24,
    }}
    message={content}
    type="error"
    showIcon
  />
)};

const Login = (props) => {
  const {userLogin = {}, submitting} = props;
  const {status, type: loginType} = userLogin;
  const [type, setType] = useState('account');
  const [verify, setVerify] = useState('');
  const [refresh, setRefresh] = useState(1);
  const [code, setCode] = useState(undefined);
  const [mobileIsNull, setMobileStatus] = useState(true);
  const [uuid, setUuid] = useState('');
  const intl = useIntl();

  useEffect(async () => { // 用于登录后再次访问登录页
    const query = await queryCurrent();
    if (query?.data?.userInfo?.id) {

      if (status === 'notActive') {
        message.warn(userLogin.news).then(
          () => {
            history.replace(`/user/active/verify=${query.data.userInfo.id}`);
          });
        return;
      }

      message.success('当前用户已登录！').then(
        () => {
          const urlParams = new URL(window.location.href);
          const params = getPageQuery();

          let {redirect} = params;

          if (redirect) {
            const redirectUrlParams = new URL(redirect);

            if (redirectUrlParams.origin === urlParams.origin) {
              redirect = redirect.substr(urlParams.origin.length);

              if (redirect.match(/^\/.*#/)) {
                redirect = redirect.substr(redirect.indexOf('#') + 1);
              }
            } else {
              window.location.href = '/';
            }
          }

          history.replace(redirect || '/');
      });
    }
  }, []);

  useEffect(() => { // 登录失败时
      if (status === 'error' && userLogin.news) {
        message.error(userLogin.news).then(() => setRefresh(refresh+1));
      }
  }, [submitting]);

  const handleSubmit = (values) => {
    if (verify !== 'ok') {
      return;
    }
    const {dispatch} = props;
    const {username, password, verifyCode, mobile, captcha} = values;
    if (loginType === 'mobile') {
      const aesPassword = encryptByAES(mobile, captcha);
      dispatch({
        type: 'login/mobile',
        payload: {...values, password: aesPassword, type, mobile, captcha},
      });
    } else {
      const aesPassword = encryptByAES(username, password);
      dispatch({
        type: 'login/login',
        payload: {...values, password: aesPassword, type, verifyCode: `${verifyCode}${code}`},
      });
    }
  };

  const validateCaptcha = async (rule, value) => {
    if (value === undefined || value.length < 4) {
      return Promise.reject();
    }
    const res = await checkCaptcha({captcha: value, uuid});
    if (res === undefined || res.data === undefined || res.data.status === undefined) {
      return Promise.reject(new Error('校验超时请重试!'));
    }
    if (res.data.status === 'error') {
      setVerify('error');
      return Promise.reject(new Error('验证码错误或过期，请重新输入或获取!'));
    }

    if (res.data.status === 'ok') {
      setCode(uuid);
      setVerify('ok');
    }
    return Promise.resolve();
  };

  return (
    <div className={styles.main}>
      <ProForm
        initialValues={{
          autoLogin: true,
        }}
        submitter={{
          render: (_, dom) => dom.pop(),
          submitButtonProps: {
            loading: submitting,
            size: 'large',
            style: {
              width: '100%',
            },
          },
        }}
        onFinish={async (values) => {
          await handleSubmit(values);
          return Promise.resolve();
        }}
      >
        <Tabs activeKey={type} onChange={setType}>
          <Tabs.TabPane
            key="account"
            tab={intl.formatMessage({
              id: 'pages.login.accountLogin.tab',
              defaultMessage: '账户密码登录',
            })}
          />
        </Tabs>

        {status === 'error' && loginType === 'account' && !submitting && (
          <LoginMessage
            content={intl.formatMessage({
              id: 'pages.login.accountLogin.errorMessage',
              defaultMessage: '账户或密码错误,请确定账号存在',
            })}
          />
        )}
        {type === 'account' && (
          <>
            <ProFormText
              name="username"
              fieldProps={{
                size: 'large',
                prefix: <UserOutlined className={styles.prefixIcon}/>,
              }}
              placeholder={intl.formatMessage({
                id: 'pages.login.username.placeholder',
                defaultMessage: '用户名',
              })}
              rules={[
                {
                  required: true,
                  message: (
                    <FormattedMessage
                      id="pages.login.username.required"
                      defaultMessage="请输入用户名!"
                    />
                  ),
                },
              ]}
            />
            <ProFormText.Password
              name="password"
              fieldProps={{
                size: 'large',
                prefix: <LockTwoTone className={styles.prefixIcon}/>,
              }}
              placeholder={intl.formatMessage({
                id: 'pages.login.password.placeholder',
                defaultMessage: '',
              })}
              rules={[
                {
                  required: true,
                  message: (
                    <FormattedMessage
                      id="pages.login.password.required"
                      defaultMessage="请输入密码！"
                    />
                  ),
                },
              ]}
            />
            <VerifyCode name="verifyCode" setVerify={setVerify} refresh={refresh} setCode={setCode}/>
          </>
        )}

        {status === 'error' && loginType === 'mobile' && !submitting && (
          <LoginMessage content="验证码错误"/>
        )}
        {type === 'mobile' && (
          <>
            <ProFormText
              fieldProps={{
                size: 'large',
                prefix: <MobileTwoTone className={styles.prefixIcon}/>,
              }}
              name="mobile"
              placeholder={intl.formatMessage({
                id: 'pages.login.phoneNumber.placeholder',
                defaultMessage: '手机号',
              })}
              rules={[
                {
                  required: true,
                  message: (
                    <FormattedMessage
                      id="pages.login.phoneNumber.required"
                      defaultMessage="请输入手机号！"
                    />
                  ),
                },
                {
                  pattern: /^1\d{10}$/,
                  message: (
                    <FormattedMessage
                      id="pages.login.phoneNumber.invalid"
                      defaultMessage="手机号格式错误！"
                    />
                  ),
                },
              ]}
            />
            <ProFormCaptcha
              fieldProps={{
                size: 'large',
                prefix: <MailTwoTone className={styles.prefixIcon}/>,
              }}
              captchaProps={{
                size: 'large',
              }}
              placeholder={intl.formatMessage({
                id: 'pages.login.captcha.placeholder',
                defaultMessage: '请输入验证码',
              })}
              captchaTextRender={(timing, count) => {
                if (timing) {
                  if (mobileIsNull) {
                    return intl.formatMessage({
                      id: 'pages.login.phoneLogin.getVerificationCode',
                      defaultMessage: '获取验证码',
                    });
                  }
                  return `${count} ${intl.formatMessage({
                    id: 'pages.getCaptchaSecondText',
                    defaultMessage: '获取验证码',
                  })}`;
                }

                return intl.formatMessage({
                  id: 'pages.login.phoneLogin.getVerificationCode',
                  defaultMessage: '获取验证码',
                });
              }}
              phoneName="mobile"
              name="captcha"
              rules={[
                {
                  required: true,
                  message: (
                    <FormattedMessage
                      id="pages.login.captcha.required"
                      defaultMessage="请输入验证码！"
                    />
                  ),
                },
                {
                  validator: async (rule, value) => validateCaptcha(rule, value)
                },
              ]}
              /* eslint-disable-next-line no-unused-vars */
              onGetCaptcha={async (mobile) => {
                if (mobileIsNull) {
                  setVerify('error');
                  message.error('请输入手机号！');
                  return;
                }

                const res = await queryCaptchaMobile({mobile}); // 查询验证码，并在后台发送给手机

                const {uuid : cuid} = res?.data?? {};
                if (cuid) {
                  setUuid(cuid);
                }

                message.success('获取验证码成功！');
              }}
            />
          </>
        )}
        <div
          style={{
            marginBottom: 24,
          }}
        >
          <ProFormCheckbox noStyle name="autoLogin" checked={false} defaultChecked={false}>
            <FormattedMessage id="pages.login.rememberMe" defaultMessage="自动登录"/>
          </ProFormCheckbox>
          <a href={"/user/forget"}
            style={{
              float: 'right',
            }}
          >
            <FormattedMessage id="pages.login.forgotPassword" defaultMessage="忘记密码"/>
          </a>
          <a href={"/user/register"}
             style={{
               float: 'right',
               marginRight: 5,
             }}
          >
            <FormattedMessage id="pages.login.registerAccount" defaultMessage="注册账号"/>
          </a>
        </div>
      </ProForm>
      <Space className={styles.other}>
        <FormattedMessage id="pages.login.loginWith" defaultMessage="快捷登录"/>
        <Link to='/user/auth/qq'><img src={qq} className={styles.icon} title={'qq互联直接登录'} alt={'qq'}/></Link>
        <Link to='/user/auth/weibo'><img src={wb} className={styles.icon} title={'微博互联直接登录'} alt={'weibo'}/></Link>
        <Link to='/user/auth/wechat'><img src={wx} className={styles.icon} title={'微信扫码登录'} alt={'wechat'}/></Link>
      </Space>
    </div>
  );
};

export default connect(({login, loading}) => ({
  userLogin: login,
  submitting: loading.effects['login/login'],
}))(Login);
