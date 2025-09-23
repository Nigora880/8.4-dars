import CollectionContent from "./CollectionContent"

async function getCollectionContent(){
  const res = await fetch("http://localhost:401/collection", {
    next: {revalidate:60} ,
  })
  return res.json();
  
}

const Collection = async () => {
  const collectionContent = await getCollectionContent()
  return <CollectionContent content={collectionContent}/>
}

export default Collection