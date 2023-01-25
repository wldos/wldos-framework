import React from 'react';
import Articles from "@/pages/account/center/components/Articles";

const BookAuthor = (props) => {
  const {
    match: {url, params: {industryType}}
  } = props;

  return (
    <Articles
      url={url}
      industryType={industryType}
      pubType={'book'}
    />
  );
};

export default BookAuthor;