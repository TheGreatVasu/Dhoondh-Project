import React, { useState, useEffect } from 'react';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';

const PendingCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    // TODO: Replace with actual API call
    const fetchPendingCompanies = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setCompanies([
          {
            id: 1,
            name: 'TechCorp Solutions',
            email: 'contact@techcorp.com',
            phone: '+1 (555) 123-4567',
            industry: 'Technology',
            companySize: '51-200 employees',
            submittedAt: '2024-01-15',
            status: 'pending',
            documents: {
              businessLicense: 'business_license.pdf',
              taxCertificate: 'tax_certificate.pdf'
            }
          },
          {
            id: 2,
            name: 'Green Energy Ltd',
            email: 'info@greenenergy.com',
            phone: '+1 (555) 987-6543',
            industry: 'Energy',
            companySize: '201-500 employees',
            submittedAt: '2024-01-14',
            status: 'pending',
            documents: {
              businessLicense: 'business_license.pdf',
              taxCertificate: 'tax_certificate.pdf'
            }
          },
          {
            id: 3,
            name: 'HealthFirst Medical',
            email: 'admin@healthfirst.com',
            phone: '+1 (555) 456-7890',
            industry: 'Healthcare',
            companySize: '11-50 employees',
            submittedAt: '2024-01-13',
            status: 'pending',
            documents: {
              businessLicense: 'business_license.pdf',
              taxCertificate: 'tax_certificate.pdf'
            }
          }
        ]);
      } catch (error) {
        console.error('Error fetching pending companies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPendingCompanies();
  }, []);

  const handleApprove = async (companyId) => {
    setActionLoading(companyId);
    try {
      // TODO: Implement API call to approve company
      console.log('Approving company:', companyId);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCompanies(prev => prev.filter(company => company.id !== companyId));
    } catch (error) {
      console.error('Error approving company:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (companyId) => {
    setActionLoading(companyId);
    try {
      // TODO: Implement API call to reject company
      console.log('Rejecting company:', companyId);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCompanies(prev => prev.filter(company => company.id !== companyId));
    } catch (error) {
      console.error('Error rejecting company:', error);
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Pending Company Approvals</h1>
        <p className="text-gray-600 mt-2">
          Review and approve company registrations
        </p>
      </div>

      {companies.length === 0 ? (
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 48 48">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No pending companies</h3>
          <p className="mt-1 text-sm text-gray-500">
            All company registrations have been processed.
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {companies.map((company) => (
            <div key={company.id} className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">{company.name}</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      Pending Review
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">
                        <strong>Email:</strong> {company.email}
                      </p>
                      <p className="text-sm text-gray-600">
                        <strong>Phone:</strong> {company.phone}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        <strong>Industry:</strong> {company.industry}
                      </p>
                      <p className="text-sm text-gray-600">
                        <strong>Size:</strong> {company.companySize}
                      </p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600">
                      <strong>Submitted:</strong> {new Date(company.submittedAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Documents</h4>
                    <div className="flex space-x-4">
                      <a
                        href={`/documents/${company.id}/business-license`}
                        className="text-blue-600 hover:text-blue-800 text-sm underline"
                      >
                        {company.documents.businessLicense}
                      </a>
                      <a
                        href={`/documents/${company.id}/tax-certificate`}
                        className="text-blue-600 hover:text-blue-800 text-sm underline"
                      >
                        {company.documents.taxCertificate}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col space-y-2 ml-6">
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => handleApprove(company.id)}
                    loading={actionLoading === company.id}
                    disabled={actionLoading === company.id}
                  >
                    {actionLoading === company.id ? <Loader size="sm" /> : 'Approve'}
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleReject(company.id)}
                    loading={actionLoading === company.id}
                    disabled={actionLoading === company.id}
                  >
                    {actionLoading === company.id ? <Loader size="sm" /> : 'Reject'}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">
              Review Guidelines
            </h3>
            <div className="mt-2 text-sm text-blue-700">
              <ul className="list-disc list-inside space-y-1">
                <li>Verify all company information is accurate</li>
                <li>Check that required documents are uploaded and valid</li>
                <li>Ensure the company meets our registration requirements</li>
                <li>Contact the company if additional information is needed</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PendingCompanies;
