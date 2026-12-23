import Image from 'next/image';

const photo=(id)=>id.startsWith('https://')?id:`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`;

export default function CategoryImagePage({title,subtitle,items}){
  return <main className="category-image-page">
    <section className="page-intro"><div className="wrap"><span className="eyebrow">MANNATTEES / COLLECTION</span><h1 className="display">{title}</h1><p>{subtitle}</p></div></section>
    <section className="category-image-section section-pad"><div className="wrap category-image-grid">{items.map(([label,id],index)=><figure className="category-image-card" key={label}><div><Image src={photo(id)} alt={label} fill sizes="(max-width:700px) 100vw, 33vw"/><span>0{index+1} / {label}</span></div></figure>)}</div></section>
  </main>;
}
