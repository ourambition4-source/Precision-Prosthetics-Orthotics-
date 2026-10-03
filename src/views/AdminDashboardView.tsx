import React, { useState, useEffect } from 'react';
import { 
  AdminSidebar, 
  AdminTab 
} from '../components/admin/AdminSidebar';
import { AdminHeader } from '../components/admin/AdminHeader';
import { AdminDashboardOverview } from './admin/AdminDashboardOverview';
import { AdminProductsView } from './admin/AdminProductsView';
import { AdminTestimonialsView } from './admin/AdminTestimonialsView';
import { AdminServicesView } from './admin/AdminServicesView';
import { AdminResourcesView } from './admin/AdminResourcesView';
import { AdminConsultationsView } from './admin/AdminConsultationsView';
import { AdminMediaView } from './admin/AdminMediaView';
import { AdminSettingsView } from './admin/AdminSettingsView';

// Modals
import { ProductFormModal } from '../components/admin/ProductFormModal';
import { ProductPreviewModal } from '../components/admin/ProductPreviewModal';
import { TestimonialFormModal } from '../components/admin/TestimonialFormModal';
import { ServiceEditModal } from '../components/admin/ServiceEditModal';
import { ResourceFormModal } from '../components/admin/ResourceFormModal';
import { ConsultationDetailModal } from '../components/admin/ConsultationDetailModal';
import { MediaUploadModal } from '../components/admin/MediaUploadModal';
import { DeleteConfirmModal } from '../components/admin/DeleteConfirmModal';

// Stores
import { productStore } from '../services/productStore';
import { testimonialStore } from '../services/testimonialStore';
import { servicesStore } from '../services/servicesStore';
import { resourcesStore } from '../services/resourcesStore';
import { mediaStore } from '../services/mediaStore';
import { settingsStore, FullSiteSettings } from '../services/settingsStore';
import { enquiryStore } from '../services/enquiryStore';
import { adminAuthStore } from '../services/adminAuthStore';

// Types
import { 
  Product, 
  TestimonialItem, 
  ServiceItem, 
  ResourceArticle, 
  ConsultationEnquiry, 
  MediaItem, 
  AdminUser, 
  NavTab, 
  ProductStatus, 
  ConsultationStatus 
} from '../types';
import { useAdminToast } from '../components/admin/AdminToast';

interface AdminDashboardViewProps {
  setActiveTab: (tab: NavTab) => void;
  currentUser: AdminUser;
  onLogout: () => void;
  initialTab?: AdminTab;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  setActiveTab,
  currentUser,
  onLogout,
  initialTab = 'dashboard'
}) => {
  const [currentTab, setCurrentTab] = useState<AdminTab>(initialTab);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { showToast } = useAdminToast();

  // Data states
  const [products, setProducts] = useState<Product[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [resources, setResources] = useState<ResourceArticle[]>([]);
  const [enquiries, setEnquiries] = useState<ConsultationEnquiry[]>([]);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [settings, setSettings] = useState<FullSiteSettings>(settingsStore.getAllSettings());

  // Modal active states
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);

  const [isTestimonialFormOpen, setIsTestimonialFormOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialItem | null>(null);

  const [isServiceEditOpen, setIsServiceEditOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);

  const [isResourceFormOpen, setIsResourceFormOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<ResourceArticle | null>(null);

  const [selectedConsultation, setSelectedConsultation] = useState<ConsultationEnquiry | null>(null);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  const [isMediaUploadOpen, setIsMediaUploadOpen] = useState(false);
  const [editingMedia, setEditingMedia] = useState<MediaItem | null>(null);

  // Deletion modal state
  const [deleteModalConfig, setDeleteModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  // Sync with Stores
  useEffect(() => {
    setProducts(productStore.getAll());
    setTestimonials(testimonialStore.getAll());
    setServices(servicesStore.getAll());
    setResources(resourcesStore.getAll());
    setEnquiries(enquiryStore.getAll() as ConsultationEnquiry[]);
    setMedia(mediaStore.getAll());
    setSettings(settingsStore.getAllSettings());

    // The stores are constructed before authentication is established. Hydrate
    // again after the admin portal mounts so the signed-in Supabase session can
    // pull private drafts and seed the shared CMS on a first deployment.
    void Promise.all([
      productStore.syncFromCloud(),
      testimonialStore.syncFromCloud(),
      servicesStore.syncFromCloud(),
      resourcesStore.syncFromCloud(),
      enquiryStore.syncFromCloud(),
      mediaStore.syncFromCloud(),
      settingsStore.syncFromCloud()
    ]);

    const unsubProducts = productStore.subscribe(() => setProducts(productStore.getAll()));
    const unsubTestimonials = testimonialStore.subscribe(() => setTestimonials(testimonialStore.getAll()));
    const unsubServices = servicesStore.subscribe(() => setServices(servicesStore.getAll()));
    const unsubResources = resourcesStore.subscribe(() => setResources(resourcesStore.getAll()));
    const unsubEnquiries = enquiryStore.subscribe(() => setEnquiries(enquiryStore.getAll() as ConsultationEnquiry[]));
    const unsubMedia = mediaStore.subscribe(() => setMedia(mediaStore.getAll()));
    const unsubSettings = settingsStore.subscribe(() => setSettings(settingsStore.getAllSettings()));

    return () => {
      unsubProducts();
      unsubTestimonials();
      unsubServices();
      unsubResources();
      unsubEnquiries();
      unsubMedia();
      unsubSettings();
    };
  }, []);

  const pendingTestimonialsCount = testimonials.filter((t) => t.status === 'pending').length;
  const newEnquiriesCount = enquiries.filter((e) => e.status === 'new').length;

  // PRODUCT HANDLERS
  const handleSaveProduct = (productData: Partial<Product>) => {
    if (editingProduct) {
      productStore.update(editingProduct.id, productData);
      showToast('Product Updated', `"${productData.name}" has been updated.`, 'success');
    } else {
      productStore.create(productData as any);
      showToast('Product Created', `"${productData.name}" added to clinical catalog.`, 'success');
    }
    setIsProductFormOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (product: Product) => {
    setDeleteModalConfig({
      isOpen: true,
      title: 'Delete Clinical Product',
      message: `Are you sure you want to delete "${product.name}"? This action cannot be undone.`,
      onConfirm: () => {
        productStore.delete(product.id);
        showToast('Product Deleted', `"${product.name}" removed from catalog.`, 'info');
        setDeleteModalConfig(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  // TESTIMONIAL HANDLERS
  const handleSaveTestimonial = (itemData: Partial<TestimonialItem>) => {
    if (editingTestimonial) {
      testimonialStore.update(editingTestimonial.id, itemData);
      showToast('Testimonial Updated', 'Testimonial details updated successfully.', 'success');
    } else {
      testimonialStore.create(itemData as any);
      showToast('Testimonial Created', 'New patient review added.', 'success');
    }
    setIsTestimonialFormOpen(false);
    setEditingTestimonial(null);
  };

  const handleApproveTestimonial = (id: string) => {
    testimonialStore.approve(id);
    showToast('Review Approved', 'Patient testimonial is now published on the public website.', 'success');
  };

  const handleRejectTestimonial = (id: string) => {
    testimonialStore.reject(id);
    showToast('Review Rejected', 'Testimonial marked as rejected and hidden.', 'info');
  };

  const handleDeleteTestimonial = (item: TestimonialItem) => {
    setDeleteModalConfig({
      isOpen: true,
      title: 'Delete Testimonial',
      message: `Are you sure you want to permanently delete the testimonial from "${item.name}"?`,
      onConfirm: () => {
        testimonialStore.delete(item.id);
        showToast('Testimonial Deleted', 'Record deleted from database.', 'info');
        setDeleteModalConfig(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  // SERVICE HANDLERS
  const handleSaveService = (serviceData: Partial<ServiceItem>) => {
    if (editingService) {
      servicesStore.update(editingService.id, serviceData);
      showToast('Service Updated', `"${serviceData.title}" details updated.`, 'success');
      setIsServiceEditOpen(false);
      setEditingService(null);
    }
  };

  // RESOURCE HANDLERS
  const handleSaveResource = (articleData: Partial<ResourceArticle>) => {
    if (editingResource) {
      resourcesStore.update(editingResource.id, articleData);
      showToast('Guide Updated', `"${articleData.title}" updated successfully.`, 'success');
    } else {
      resourcesStore.create(articleData as any);
      showToast('Guide Published', `"${articleData.title}" created.`, 'success');
    }
    setIsResourceFormOpen(false);
    setEditingResource(null);
  };

  const handleDeleteResource = (article: ResourceArticle) => {
    setDeleteModalConfig({
      isOpen: true,
      title: 'Delete Educational Guide',
      message: `Are you sure you want to delete "${article.title}"?`,
      onConfirm: () => {
        resourcesStore.delete(article.id);
        showToast('Guide Deleted', 'Article removed from patient resources.', 'info');
        setDeleteModalConfig(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  // CONSULTATION HANDLERS
  const handleUpdateConsultationStatus = (id: string, status: ConsultationStatus) => {
    enquiryStore.updateStatus(id, status as any);
    showToast('Lead Status Updated', `Status changed to ${status.toUpperCase()}.`, 'success');
  };

  const handleDeleteConsultation = (id: string) => {
    enquiryStore.delete(id);
    showToast('Lead Deleted', 'Consultation enquiry removed.', 'info');
  };

  // MEDIA HANDLERS
  const handleDeleteMedia = (item: MediaItem) => {
    setDeleteModalConfig({
      isOpen: true,
      title: 'Delete Image Asset',
      message: `Are you sure you want to delete "${item.title}" from the media library?`,
      onConfirm: () => {
        mediaStore.delete(item.id);
        showToast('Asset Deleted', 'Image removed from library.', 'info');
        setDeleteModalConfig(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row overflow-x-hidden text-slate-900 font-sans antialiased">
      {/* Sidebar */}
      <AdminSidebar
        currentTab={currentTab}
        currentUser={currentUser}
        onLogout={onLogout}
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          setSidebarOpen(false);
        }}
        pendingReviewsCount={pendingTestimonialsCount}
        newLeadsCount={newEnquiriesCount}
        totalProductsCount={products.length}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onExitToSite={() => setActiveTab('home')}
        onViewPublicSite={() => setActiveTab('home')}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <AdminHeader
          currentTab={currentTab}
          currentUser={currentUser}
          onLogout={onLogout}
          onOpenMobileSidebar={() => setSidebarOpen(true)}
          onViewPublicSite={() => setActiveTab('home')}
        />

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {currentTab === 'dashboard' && (
            <AdminDashboardOverview
              products={products}
              testimonials={testimonials}
              enquiries={enquiries}
              resources={resources}
              onNavigateTab={(tab) => setCurrentTab(tab)}
              onOpenAddProduct={() => {
                setEditingProduct(null);
                setIsProductFormOpen(true);
              }}
              onOpenAddTestimonial={() => {
                setEditingTestimonial(null);
                setIsTestimonialFormOpen(true);
              }}
              onOpenAddResource={() => {
                setEditingResource(null);
                setIsResourceFormOpen(true);
              }}
              onApproveTestimonial={handleApproveTestimonial}
              onRejectTestimonial={handleRejectTestimonial}
              onSelectEnquiry={(enq) => {
                setSelectedConsultation(enq);
                setIsConsultationModalOpen(true);
              }}
            />
          )}

          {currentTab === 'products' && (
            <AdminProductsView
              products={products}
              onAddProduct={() => {
                setEditingProduct(null);
                setIsProductFormOpen(true);
              }}
              onEditProduct={(p) => {
                setEditingProduct(p);
                setIsProductFormOpen(true);
              }}
              onPreviewProduct={(p) => setPreviewProduct(p)}
              onDeleteProduct={handleDeleteProduct}
              onToggleStatus={(id, status) => productStore.toggleStatus(id, status)}
              onToggleFeatured={(id) => productStore.toggleFeatured(id)}
            />
          )}

          {currentTab === 'testimonials' && (
            <AdminTestimonialsView
              testimonials={testimonials}
              onAddTestimonial={() => {
                setEditingTestimonial(null);
                setIsTestimonialFormOpen(true);
              }}
              onEditTestimonial={(t) => {
                setEditingTestimonial(t);
                setIsTestimonialFormOpen(true);
              }}
              onApproveTestimonial={handleApproveTestimonial}
              onRejectTestimonial={handleRejectTestimonial}
              onDeleteTestimonial={handleDeleteTestimonial}
              onToggleFeatured={(id) => testimonialStore.toggleFeatured(id)}
            />
          )}

          {currentTab === 'services' && (
            <AdminServicesView
              services={services}
              onEditService={(s) => {
                setEditingService(s);
                setIsServiceEditOpen(true);
              }}
            />
          )}

          {currentTab === 'resources' && (
            <AdminResourcesView
              resources={resources}
              onAddResource={() => {
                setEditingResource(null);
                setIsResourceFormOpen(true);
              }}
              onEditResource={(r) => {
                setEditingResource(r);
                setIsResourceFormOpen(true);
              }}
              onDeleteResource={handleDeleteResource}
              onToggleStatus={(id) => resourcesStore.toggleStatus(id)}
            />
          )}

          {currentTab === 'consultations' && (
            <AdminConsultationsView
              enquiries={enquiries}
              onSelectEnquiry={(enq) => {
                setSelectedConsultation(enq);
                setIsConsultationModalOpen(true);
              }}
              onUpdateStatus={handleUpdateConsultationStatus}
              onDeleteEnquiry={handleDeleteConsultation}
            />
          )}

          {currentTab === 'media' && (
            <AdminMediaView
              media={media}
              onUploadMedia={() => {
                setEditingMedia(null);
                setIsMediaUploadOpen(true);
              }}
              onEditMedia={(item) => {
                setEditingMedia(item);
                setIsMediaUploadOpen(true);
              }}
              onDeleteMedia={handleDeleteMedia}
            />
          )}

          {currentTab === 'settings' && (
            <AdminSettingsView
              settings={settings}
              onSaveSettings={(newSettings) => settingsStore.saveAll(newSettings)}
            />
          )}
        </main>
      </div>

      {/* MODALS */}
      {/* Product Form Modal */}
      {isProductFormOpen && (
        <ProductFormModal
          product={editingProduct}
          isOpen={isProductFormOpen}
          onClose={() => {
            setIsProductFormOpen(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveProduct}
        />
      )}

      {/* Product Live Preview Modal */}
      {previewProduct && (
        <ProductPreviewModal
          product={previewProduct}
          isOpen={Boolean(previewProduct)}
          onClose={() => setPreviewProduct(null)}
        />
      )}

      {/* Testimonial Form Modal */}
      {isTestimonialFormOpen && (
        <TestimonialFormModal
          testimonial={editingTestimonial}
          isOpen={isTestimonialFormOpen}
          onClose={() => {
            setIsTestimonialFormOpen(false);
            setEditingTestimonial(null);
          }}
          onSave={handleSaveTestimonial}
        />
      )}

      {/* Service Edit Modal */}
      {isServiceEditOpen && editingService && (
        <ServiceEditModal
          service={editingService}
          isOpen={isServiceEditOpen}
          onClose={() => {
            setIsServiceEditOpen(false);
            setEditingService(null);
          }}
          onSave={handleSaveService}
        />
      )}

      {/* Resource Form Modal */}
      {isResourceFormOpen && (
        <ResourceFormModal
          article={editingResource}
          isOpen={isResourceFormOpen}
          onClose={() => {
            setIsResourceFormOpen(false);
            setEditingResource(null);
          }}
          onSave={handleSaveResource}
        />
      )}

      {/* Consultation Enquiry Details Modal */}
      {isConsultationModalOpen && selectedConsultation && (
        <ConsultationDetailModal
          enquiry={selectedConsultation}
          isOpen={isConsultationModalOpen}
          onClose={() => {
            setIsConsultationModalOpen(false);
            setSelectedConsultation(null);
          }}
          onUpdateStatus={(status) => handleUpdateConsultationStatus(selectedConsultation.id, status)}
        />
      )}

      {/* Media Upload Modal */}
      {isMediaUploadOpen && (
        <MediaUploadModal
          isOpen={isMediaUploadOpen}
          item={editingMedia}
          onClose={() => {
            setIsMediaUploadOpen(false);
            setEditingMedia(null);
          }}
          onSave={(data) => {
            if (editingMedia) {
              mediaStore.update(editingMedia.id, data);
              showToast('Asset Updated', 'Media metadata and image URL updated.', 'success');
            } else {
              mediaStore.add(data);
              showToast('Asset Uploaded', 'New image asset saved to media library.', 'success');
            }
            setIsMediaUploadOpen(false);
            setEditingMedia(null);
          }}
        />
      )}

      {/* Universal Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={deleteModalConfig.isOpen}
        title={deleteModalConfig.title}
        message={deleteModalConfig.message}
        onClose={() => setDeleteModalConfig(prev => ({ ...prev, isOpen: false }))}
        onConfirm={deleteModalConfig.onConfirm}
      />
    </div>
  );
};
