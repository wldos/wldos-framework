import React from 'react';
import InfoList from "@/pages/account/center/components/InfoList";

const InfoAuthor = (props) => {
  const {
    match: {url, params: {industryType}}
  } = props;

  return (
    <InfoList
      url={url}
      industryType={industryType}
      pubType={'info'}
    />
  );
};

export default InfoAuthor;