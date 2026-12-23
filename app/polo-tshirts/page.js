import CategoryImagePage from '../../components/CategoryImagePage';

export const metadata={title:'Polo & T-shirts | MANNATTEES',description:'Browse polo shirts and custom T-shirt styles from MANNATTEES.'};

const items=[
  ['FOLDED POLO SHIRTS','photo-1716951865304-e9567c6649e4'],
  ['POLO COLOR OPTIONS','photo-1714317438040-0e8584215699'],
  ['BLUE POLO T-SHIRT','photo-1622622016645-7b7065e7c129'],
  ['WHITE POLO T-SHIRT','photo-1566350339999-d75e5368dded'],
  ['BLUE TEAM POLO','photo-1606817863280-26adec923b1a'],
  ['BEIGE POLO T-SHIRT','photo-1791579521882-7354e40ec559'],
];

export default function Page(){return <CategoryImagePage title={<>Polo & <i>T-shirts.</i></>} subtitle="A closer look at our polo and T-shirt styles." items={items}/>;}
