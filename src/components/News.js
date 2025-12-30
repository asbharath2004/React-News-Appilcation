import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem';

const News = ({category}) => {  
    // create a state to store the news articles
    const[articles,setArticles]=useState([]);
    

    // useEffect runs when the category changes 
    useEffect (() => {
    //    fetch API url  
    fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=c068353954f54d948c177072e77862e3`)
    .then(res => res.json()) 
    .then(data => {
        setArticles(data.articles|| [])
    });
    },[category]);

  return (
    <div>
      <p>{category} News</p> 
      <div style={{display:"grid" , gridTemplateColumns:"repeat(3, 1fr)",gap:"15px"}}>
        {/* Lopping throught Articles */}
         {articles.map((News,index) => (
            <NewsItem
            key={index} 
            title={News.title} 
            description={News.description} 
            image={News.urlToImage} 
            url={News.url}/>
         ))} 
         
      </div>
    </div>
  )
}

export default News
