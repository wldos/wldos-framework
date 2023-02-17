import React from 'react';
import InfoList from "@/pages/account/center/components/InfoList";

const InfoAuthor = (props) => {
  const { match: {url, params} } = props;

  return (
    <InfoList
      url={url}
      pubType={'info'}
      id={params.id}
    />
  );
};

export default InfoAuthor;