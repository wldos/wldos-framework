import React from 'react';
import Articles from "@/pages/account/center/components/Articles";

const BookAuthor = (props) => {
  const { match: {url} } = props;

  return (
    <Articles
      url={url}
      pubType={'book'}
    />
  );
};

export default BookAuthor;