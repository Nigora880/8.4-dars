import FooterContent from "./FooterContent";

async function getFooterContent() {
    const res = await fetch("http://localhost:4000/footer", {
        next: {revalidate:60} ,
    })    
    return res.json();
}

const Footer = async () => {
    const footerContent = await getFooterContent()
  return <FooterContent content={footerContent}/>
}

export default Footer