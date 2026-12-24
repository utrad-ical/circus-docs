import styles from './ProductLabel.module.css';

export type Product = 'DB' | 'CS';

const ProductLabel = ({ name }: { name: Product }) => (
  <span className={styles.label} data-product={name}>
    {name}
  </span>
);

export default ProductLabel;
