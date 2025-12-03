import React from 'react'

const BlogPost = ({title,subtitle,content}) => {
  return (
    <>
      <div>
         <h1>{title}</h1>
         <h2>{subtitle}</h2>
         <h3>{content}</h3>
       </div>
    </>
  )
}

export default BlogPost
