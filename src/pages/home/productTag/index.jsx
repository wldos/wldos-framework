import React from 'react';
import Info from "@/pages/home/components/Info";

const ProductTag = (props) => {
  const {
    match: {params: {industryType, slugTag}}
  } = props;

  return (
    industryType &&
    <Info
      url={`/info/${industryType}/tag/${slugTag}`}
      industryType={industryType}
      slugTerm={slugTag}
      pubType="book"
    />
  );
};

export default ProductTag;