import React from 'react';
import InfoList from "@/pages/account/center/components/InfoList";

const InfoAuthor = (props) => {
  const {
    match: {url, params: {contentType}}
  } = props;

  return (
    <InfoList
      url={url}
      contentType={contentType}
      postType={'info'}
    />
  );
};

export default InfoAuthor;