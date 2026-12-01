import GoodsCard from './GoodsCard';

function GoodsGallery() {
    const goods = [
        { id: 1, name: 'Калькулятор', price: 450, image: process.env.PUBLIC_URL + '/Calc.jpg' },
        { id: 2, name: 'Смартфон', price: 18500, image: process.env.PUBLIC_URL + '/smartphone.jpg' },
        { id: 3, name: 'Фотоапарат', price: 24000, image: process.env.PUBLIC_URL + '/large.jpg' },
        { id: 4, name: 'Навушники', price: 3200, image: process.env.PUBLIC_URL + '/head.jpeg' },
        { id: 5, name: 'Ноутбук', price: 35000, image: process.env.PUBLIC_URL + '/laptop.jpg' },
        { id: 6, name: 'Смарт-годинник', price: 6800, image: process.env.PUBLIC_URL + '/watch.jpg' }
    ];

    return (
        <div className="gallery">
            {goods.map(item => (
                <GoodsCard 
                    key={item.id} 
                    name={item.name} 
                    price={item.price} 
                    image={item.image} 
                />
            ))}
        </div>
    );
}

export default GoodsGallery;