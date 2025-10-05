import prod1 from '../../assets/images/product1.jpg';
import prod2 from '../../assets/images/product2.jpg';
import styles from './Products.module.css';

export default function Products() {
  const items = [
    { id: 1, title: 'Solution A', img: prod1, desc: 'High quality telecom product A.' },
    { id: 2, title: 'Solution B', img: prod2, desc: 'Cutting-edge electronic B.' },
  ];

  return (
    <section className={styles.productsSection}>
      <h2>Our Products & Solutions</h2>
      <div className={styles.grid}>
        {items.map(item => (
          <div key={item.id} className={styles.card}>
            <img src={item.img} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
