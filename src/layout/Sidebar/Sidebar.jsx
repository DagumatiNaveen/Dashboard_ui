import { useEffect, useState } from 'react';
import { personsImgs } from '../../utils/images';
import { navigationLinks } from '../../data/data';
import "./Sidebar.css";
import { useContext } from 'react';
import { SidebarContext } from '../../context/sidebarContext';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const [activeLinkIdx] = useState(1);
  const [sidebarClass, setSidebarClass] = useState("");
  const { isSidebarOpen } = useContext(SidebarContext);

  useEffect(() => {
    if(isSidebarOpen){
      setSidebarClass('sidebar-change');
    } else {
      setSidebarClass('');
    }
  }, [isSidebarOpen]);

  return (
    <div className={ `sidebar ${sidebarClass}` }>
      <div className="user-info">
          <div className="info-img img-fit-cover">
              <img src={ personsImgs.DSC_0005 } alt="profile image" />
          </div>
          <span className="info-name">alice-doe</span>
      </div>

      <nav className="navigation">
          <ul className="nav-list">
            {
              navigationLinks.map((navigationLink) => {
                const pathMap = {
                  'Home': '/',
                  'Budget': '/budget',
                  'Transactions': '/transactions',
                  'Subscriptions': '/subscriptions',
                  'Loans': '/loans',
                  'Reports': '/reports',
                  'Savings': '/savings',
                  'Financial Advice': '/financial-advice',
                  'Account': '/account',
                  'Settings': '/settings'
                };

                const to = pathMap[navigationLink.title] || '#';

                return (
                  <li className="nav-item" key={navigationLink.id}>
                    { to !== '#' ? (
                      <Link to={to} className={ `nav-link ${ navigationLink.id === activeLinkIdx ? 'active' : null }` }>
                        <img src={ navigationLink.image } className="nav-link-icon" alt={navigationLink.title} />
                        <span className="nav-link-text">{ navigationLink.title }</span>
                      </Link>
                    ) : (
                      <a href="#" className={ `nav-link ${ navigationLink.id === activeLinkIdx ? 'active' : null }` }>
                        <img src={ navigationLink.image } className="nav-link-icon" alt={navigationLink.title} />
                        <span className="nav-link-text">{ navigationLink.title }</span>
                      </a>
                    )}
                  </li>
                );
              })
            }
          </ul>
      </nav>
    </div>
  )
}

export default Sidebar
