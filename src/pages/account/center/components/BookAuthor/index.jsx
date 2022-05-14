import React from 'react';
import Articles from "@/pages/account/center/components/Articles";

const BookAuthor = (props) => {
  const {
    match: {url, params: {contentType}}
  } = props;

  return (
    <Articles
      url={url}
      contentType={contentType}
      postType={'book'}
    />
  );
};

export default BookAuthor;