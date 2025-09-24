import React from 'react'
import HeroContent from './HeroContent'

async function getHeroContent(){
  const res = await fetch("http://localhost:4000/hero", {
    next: {revalidate:60} ,
  });
  return res.json();
}

const Hero = async () => {
  const heroContent = await getHeroContent()
  return <HeroContent content={heroContent}/>
}

export default Hero