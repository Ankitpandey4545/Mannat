import CategoryImagePage from '../../components/CategoryImagePage';

export const metadata={title:'Hoodies & Uniforms | MANNATTEES',description:'Browse hoodies, sweatshirts and uniform apparel from MANNATTEES.'};

const items=[
  ['CUSTOM SWEATSHIRTS','https://plus.unsplash.com/premium_photo-1673356302169-574db56b52cd?auto=format&fit=crop&w=1400&q=85'],
  ['BLACK HOODIE','photo-1612978322313-be209301e185'],
  ['GREY HOODIE','photo-1564557287817-3785e38ec1f5'],
  ['SCHOOL UNIFORMS','photo-1591219233007-4ac041f8c2be'],
  ['UNIFORM APPAREL','photo-1573894998033-c0cef4ed722b'],
  ['TEAM UNIFORMS','photo-1600792174569-59e1e0be0619'],
  ['WHITE HOODIE','photo-1601063476271-a159c71ab0b3'],
  ['WHITE PULLOVER HOODIE','photo-1615397587950-3cbb55f95b77'],
  ['HOODIE AT SUNSET','photo-1600533128149-bc829641470a'],
];

export default function Page(){return <CategoryImagePage title={<>Hoodies & <i>uniforms.</i></>} subtitle="Explore warm layers and coordinated apparel for your crew." items={items}/>;}
