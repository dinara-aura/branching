import Sidebar from "./Sidebar";
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact ,FaTelegram} from 'react-icons/fa'; // react-icons ishlatilishi


const Home = () => {
  return (
    <div className="container" style={{ display: 'flex', padding: '20px', gap: '40px' }}>
      
      <Sidebar /> 


      <section className="content">
        <h2>Men haqimda</h2>
        <p>Men Abdullaxonova Dinora.
          Men 6-sinf o'quvchisiman.
           yoshim 13da. IT sohasiga qiziqaman.
          Orzuyim prafessional dasturchi bo'lish.
          Menga "stich","hello kitty" va "labubu" o'yinchoqlari yoqadi.
          Men Reactni mavzularini tugatdim, endi demo dayni topshiryapman.
          Anchadan buyon demo dayni topshiryapman lekin qaytarib yuborishyapti.
          Bu safar qubul qilishadi degan umiddaman.
          </p><br/>

        <h3>Mening kurslarim</h3>
        <div className="skills-grid" style={{ display: 'flex', gap: '20px', 
          fontSize: '55px' }}>
          <FaHtml5 color="#ec380b" />
          <FaCss3Alt color="#264de4" />
          <FaJsSquare color="#f7df1e" />
          <FaReact color="#61dbfb" />
        </div>
      </section>

<div className="container">
  <aside className="sidebar">
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTufK16DzwxQ1FW9MfNtlGSAWYdcAXGZuEqBg&s" 
    className="profile-img" alt="Dinara" />
    <h3>A.Dinora.</h3>
    <button className="btn-contact">Bog'lanish</button>
    <div className="social-links">
      <div className="social-item"><FaTelegram color="blue"/> @dinara_1320</div>
     
    </div>
  </aside>

  <main className="content">
    <h2>Men haqimda</h2>
    <p className="about-text">Men Abdullaxonova Dinora.
       Menga "stich","hello kitty" va "labubu" o'yinchoqlari yoqadi.
 Men Reactni mavzularini tugatdim, endi demo dayni topshiryapman.
          Anchadan buyon demo dayni topshiryapman lekin qaytarib yuborishyapti.
          Bu safar qubul qilishadi degan umiddaman.
          
    </p>

    <h3>Mening kurslarim</h3>
    <div className="skills-grid">
      <div className="skill-card"><FaHtml5 /></div>
      <div className="skill-card"><FaCss3Alt /></div>
      <div className="skill-card"><FaJsSquare /></div>
      <div className="skill-card"><FaReact /></div>
    </div>
  </main>
</div>


    </div>
  );
};

export default Home;