import {connect, FormattedMessage} from 'umi';
import React, { Component } from 'react';
import {List, message} from 'antd';
import Passwd from "@/pages/account/settings/components/Passwd";
import {encryptByAES} from "@/utils/utils";
import {updateMobile, updatePasswd} from "@/pages/account/settings/service";
import Mobile from "@/pages/account/settings/components/Mobile";

const passwordStrength = {
  strong: (
    <span className="strong">
      <FormattedMessage id="account.security.strong" defaultMessage="Strong" />
    </span>
  ),
  medium: (
    <span className="medium">
      <FormattedMessage id="account.security.medium" defaultMessage="Medium" />
    </span>
  ),
  weak: (
    <span className="weak">
      <FormattedMessage id="account.security.weak" defaultMessage="Weak" />
    </span>
  ),
};

const changePasswd = async (values) => {
  const {username, oldPasswd, id, password, confirm} = values;
  const aesPassword = encryptByAES(username, oldPasswd);

  try {
    const res = await updatePasswd({
      oldPasswd: aesPassword, id, password, confirm
    });

    if (res && res.data) {
      const {status, news} = res.data;
      if (status === 'error'){
        message.error(news);
        return false;
      }
    }
    message.info("修改成功，请重新登陆！");
    return true;
  } catch (error) {
    message.error('修改失败请重试！');
    return false;
  }
};

const changeMobile = async (values) => {
  const {oldMobile, id, mobile} = values;

  try {
    const res = await updateMobile({
      oldMobile, id, mobile
    });

    if (res && res.data) {
      const {status, news} = res.data;
      if (status === 'error'){
        message.error(news);
        return false;
      }
    }
    message.info("修改成功！");
    return true;
  } catch (error) {
    message.error('修改失败请重试！');
    return false;
  }
};

class SecurityView extends Component {
  constructor(props) {
    super(props);
    this.state = {
      modalVisible: false,
      formValues: {},
      mobileVisible: false,
    };
  }

  updateCurrent = () => {
    const {dispatch} = this.props;
    dispatch({
      type: 'account/fetchCurrent',
    });
  };

  setPasswd = (visible, u) => {
    this.setState({
      modalVisible: visible,
      formValues: u,
    });
  };

  setMobile = (visible, u) => {
    this.setState({
      mobileVisible: visible,
      formValues: u,
    });
  };

  getData = (u) => [
    {
      title: <FormattedMessage id="account.security.password" />,
      description: (
        <>
          <FormattedMessage id="account.security.password-description" />
          {passwordStrength[u.sec?.passStatus?? 'strong']}
        </>
      ),
      actions: [
        <a key="Modify" onClick={() => this.setPasswd(true, u)} >
          <FormattedMessage id="account.security.modify" defaultMessage="Modify" />
        </a>,
      ],
    },
    {
      title: <FormattedMessage id="account.security.phone" />,
      description: <><FormattedMessage id="account.security.phone-description" />{u.sec?.mobile?? '未设置'}</>,
      actions: [
        <a key="Modify" onClick={() => this.setMobile(true, u)}>
          <FormattedMessage id="account.security.modify" defaultMessage="Modify" />
        </a>,
      ],
    },
    {
      title: <FormattedMessage id="account.security.question" />,
      description: <FormattedMessage id="account.security.question-description" />,
      actions: [
        <a key="Set" onClick={() => alert('暂未实现')}>
          <FormattedMessage id="account.security.set" defaultMessage="Set" />
        </a>,
      ],
    },
    {
      title: <FormattedMessage id="account.security.email" />,
      description: <><FormattedMessage id="account.security.email-description" />{'c***wldos.com'}</>,
      actions: [
        <a key="Modify" onClick={() => alert('暂未实现')}>
          <FormattedMessage id="account.security.modify" defaultMessage="Modify" />
        </a>,
      ],
    },
    {
      title:  <FormattedMessage id="account.security.mfa" />,
      description: <FormattedMessage id="account.security.mfa-description" />,
      actions: [
        <a key="bind" onClick={() => alert('暂未实现')}>
          <FormattedMessage id="account.security.bind" defaultMessage="Bind" />
        </a>,
      ],
    },
  ];

  render() {
    const {currentUser} = this.props;
    if (!currentUser?.id) {
      return '';
    }

    const data = this.getData(currentUser);

    const {modalVisible, formValues, mobileVisible} = this.state;

    return (
      <>
        <List
          itemLayout="horizontal"
          dataSource={data}
          renderItem={(item) => (
            <List.Item actions={item.actions}>
              <List.Item.Meta title={item.title} description={item.description} />
            </List.Item>
          )}
        />
        {formValues && Object.keys(formValues).length ? (
          <Passwd
            onSubmit={async (value) => {
              const success = await changePasswd(value);

              if (success) {
                this.setPasswd(false, {});

                this.updateCurrent();
              }
            }}
            onCancel={() => {
              this.setPasswd(false, {});
            }}
            modalVisible={modalVisible}
            values={formValues}
          />
        ) : null}
        {formValues && Object.keys(formValues).length ? (
          <Mobile
            onSubmit={async (value) => {
              const success = await changeMobile(value);

              if (success) {
                this.setMobile(false, {});

                this.updateCurrent();
              }
            }}
            onCancel={() => {
              this.setMobile(false, {});
            }}
            modalVisible={mobileVisible}
            values={formValues}
          />
        ) : null}
      </>
    );
  }
}

export default connect(({account}) => ({
  currentUser: account.currentUser,
}))(SecurityView);
