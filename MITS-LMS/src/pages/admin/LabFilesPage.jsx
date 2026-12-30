import { FileText } from 'lucide-react'
import DataTable from '../../components/admin/DataTable'
import SectionCard from '../../components/admin/SectionCard'
import { useAdminData } from '../../context/useAdminData'

/**
 * IoT Department repository of manuals, safety SOPs, and datasheets.
 */
function LabFilesPage() {
  const { labFiles } = useAdminData()
  const fileTypes = [...new Set(labFiles.map((f) => f.fileType))]

  return (
    <div className="mx-auto max-w-[1440px]">
      <SectionCard
        title="IoT Department Reference Files"
        subtitle="Official IoT manuals, safety SOPs, and hardware datasheets"
      >
        <DataTable
          rows={labFiles}
          searchKeys={['title', 'fileType', 'uploadedBy']}
          searchPlaceholder="Search files by title, document type, or uploader..."
          filters={[
            {
              key: 'fileType',
              label: 'Document Type',
              options: fileTypes,
            },
          ]}
          columns={[
            {
              key: 'title',
              label: 'Document Title',
              render: (row) => (
                <div className="flex items-center gap-2.5">
                  <FileText
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span className="font-medium text-text">{row.title}</span>
                </div>
              ),
            },
            { key: 'fileType', label: 'Type' },
            { key: 'size', label: 'Size', align: 'right' },
            { key: 'uploadedBy', label: 'Uploaded By' },
            { key: 'updatedAt', label: 'Updated' },
          ]}
        />
      </SectionCard>
    </div>
  )
}

export default LabFilesPage
