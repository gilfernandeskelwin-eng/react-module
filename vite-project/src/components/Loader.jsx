import styles from './Loader.module.css';

function Loader() {
  return (
    /* Atenção ao uso dos colchetes ['...']: 
       Como sua classe no CSS tem hífen, o JavaScript exige essa sintaxe.
    */
    <div className={styles['loader-container']}>
      <div className={styles.spinner}></div>
      <h1 className={styles['loading-text']}>Carregando...</h1>
    </div>
  );
}

export default Loader;