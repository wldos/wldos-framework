import React from 'react';
import InfoList from "@/pages/account/center/components/InfoList";

const InfoAuthor = (props) => {
  const { match: {url} } = props;

  return (
    <InfoList
      url={url}
      pubType={'info'}
    />
  );
};

export default InfoAuthor;