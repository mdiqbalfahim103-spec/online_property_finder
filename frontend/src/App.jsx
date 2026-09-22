import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PropertyList from './pages/PropertyList';
import Dashboard from './pages/Dashboard';
import Maintenance from './pages/Maintenance';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import PartnerAgreementPage from './pages/PartnerAgreementPage';
import AboutPage from './pages/AboutPage';
import BlogsPage from './pages/BlogsPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import BlogDetailPage from './pages/BlogDetailPage';
import AddPropertyModal from './components/AddPropertyModal';
import Footer from './components/Footer';
import { api } from './api/client';
import { useAuth } from './context/AuthContext';
import './index.css';

export default function App() {
  const { user } = useAuth();
  const [currentTab, setCurrentTab] = useState('properties'); // 'properties' | 'property-detail' | 'dashboard' | 'about' | 'blogs' | 'blog-detail' | 'contact' | 'login' | 'register'
  const [detailPropertyId, setDetailPropertyId] = useState(null);
  const [selectedBlogId, setSelectedBlogId] = useState(null);

  // Listings state
  const [properties, setProperties] = useState([]);
  const [loadingProps, setLoadingProps] = useState(true);
  const [filters, setFilters] = useState({
    location: '',
    property_type: '',
    min_price: '',
    max_price: '',
  });

  // Modals state
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const fetchProperties = async () => {
    setLoadingProps(true);
    try {
      const data = await api.getProperties(filters);
      setProperties(data || []);
    } catch (err) {
      console.error('Error fetching properties:', err);
    } finally {
      setLoadingProps(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [filters]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      location: '',
      property_type: '',
      min_price: '',
      max_price: '',
    });
  };

  const handleSaveProperty = async (payload, id) => {
    if (id) {
      await api.updateProperty(id, payload);
    } else {
      await api.createProperty(payload);
    }
    fetchProperties();
  };

  const handleDeleteProperty = async (id) => {
    if (!window.confirm('Are you sure you want to delete this property listing?')) return;
    try {
      await api.deleteProperty(id);
      fetchProperties();
    } catch (err) {
      alert(err.message || 'Failed to delete property.');
    }
  };

  const handleApplyLease = (prop) => {
    setSelectedProperty(null);
    if (!user) {
      setIsAuthOpen(true);
    } else {
      setCurrentTab('dashboard');
    }
  };

  return (
    <div className="app-root">
      {currentTab !== 'login' && currentTab !== 'register' && (
        <Navbar
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          onOpenAuth={() => setCurrentTab('login')}
          onOpenAddProperty={() => {
            setEditingProperty(null);
            setIsAddOpen(true);
          }}
        />
      )}

      <main className="main-content">
        {currentTab === 'properties' && (
          <PropertyList
            properties={properties}
            loading={loadingProps}
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            onSearch={fetchProperties}
            onSelectProperty={(prop) => {
              const id = typeof prop === 'object' && prop !== null ? prop.id : prop;
              setDetailPropertyId(id);
              setCurrentTab('property-detail');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onEditProperty={(prop) => {
              setEditingProperty(prop);
              setIsAddOpen(true);
            }}
            onDeleteProperty={handleDeleteProperty}
            onOpenAdd={() => {
              setEditingProperty(null);
              setIsAddOpen(true);
            }}
            onOpenAuth={() => setCurrentTab('login')}
          />
        )}

        {currentTab === 'property-detail' && (
          <PropertyDetailPage
            propertyId={detailPropertyId}
            onBack={() => {
              setCurrentTab('properties');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectProperty={(id) => {
              setDetailPropertyId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigate={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'about' && (
          <AboutPage
            onSelectTab={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'blogs' && (
          <BlogsPage
            onSelectTab={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectBlog={(id) => {
              setSelectedBlogId(id);
              setCurrentTab('blog-detail');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'blog-detail' && (
          <BlogDetailPage
            blogId={selectedBlogId}
            onBack={() => {
              setCurrentTab('blogs');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectBlog={(id) => {
              setSelectedBlogId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectTab={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'contact' && (
          <ContactPage
            onSelectTab={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'dashboard' && (
          <Dashboard
            onSelectProperty={(prop) => {
              const id = typeof prop === 'object' && prop !== null ? prop.id : prop;
              setDetailPropertyId(id);
              setCurrentTab('property-detail');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAddProperty={() => {
              setEditingProperty(null);
              setIsAddOpen(true);
            }}
          />
        )}

        {currentTab === 'maintenance' && <Maintenance />}

        {currentTab === 'privacy' && (
          <PrivacyPolicyPage
            onBack={() => setCurrentTab('properties')}
            onNavigateLegal={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'terms' && (
          <TermsPage
            onBack={() => setCurrentTab('properties')}
            onNavigateLegal={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'partner' && (
          <PartnerAgreementPage
            onBack={() => setCurrentTab('properties')}
            onNavigateLegal={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'login' && (
          <LoginPage
            onNavigate={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'register' && (
          <RegisterPage
            onNavigate={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Add / Edit Property Modal */}
      <AddPropertyModal
        isOpen={isAddOpen}
        editingProperty={editingProperty}
        onClose={() => {
          setIsAddOpen(false);
          setEditingProperty(null);
        }}
        onSave={handleSaveProperty}
      />

      {currentTab !== 'login' && currentTab !== 'register' && (
        <Footer onSelectTab={setCurrentTab} />
      )}
    </div>
  );
}
