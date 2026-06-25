import React, { useState, useRef } from "react";
import { 
  Folder, 
  File, 
  FileText, 
  UploadCloud, 
  Plus, 
  Search, 
  ChevronRight, 
  Layers, 
  Info, 
  Trash2,
  HardDrive,
  Download,
  CheckCircle2
} from "lucide-react";
import { ClientFolder, DesignFile } from "../types";

interface DesignAssetViewProps {
  folders: ClientFolder[];
  onAddFileToFolder: (folderId: string, newFile: Omit<DesignFile, "id" | "updatedAt">) => void;
  onDeleteFile: (folderId: string, fileId: string) => void;
}

export default function DesignAssetView({ folders, onAddFileToFolder, onDeleteFile }: DesignAssetViewProps) {
  const [selectedFolderId, setSelectedFolderId] = useState<string>(folders[0]?.id || "");
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedFolder = folders.find(f => f.id === selectedFolderId) || folders[0];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processUploadedFile(e.target.files[0]);
    }
  };

  const processUploadedFile = (file: globalThis.File) => {
    setIsUploading(true);
    setUploadSuccess(false);

    // Simulate high-speed AWS asset storage ingestion
    setTimeout(() => {
      // Determine file extension
      const extension = file.name.split(".").pop()?.toLowerCase() || "ppt";
      const mappedType = ["ppt", "tiff", "pdf", "jpg", "png", "dwg"].includes(extension)
        ? (extension as any)
        : "pdf";

      // Convert size to MB-friendly format
      const sizeInMB = (file.size / (1024 * 1024)).toFixed(1);
      const formattedSize = `${sizeInMB} MB`;

      onAddFileToFolder(selectedFolderId, {
        name: file.name,
        type: mappedType,
        size: formattedSize
      });

      setIsUploading(false);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    }, 1500);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case "ppt":
        return <Layers className="w-8 h-8 text-rose-500" />;
      case "tiff":
        return <FileText className="w-8 h-8 text-purple-500" />;
      case "pdf":
        return <File className="w-8 h-8 text-amber-500" />;
      default:
        return <File className="w-8 h-8 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="text-xs font-semibold tracking-wider text-luxury-600 uppercase">Asset Management</span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-display mt-1">CAD, 3D & PPT Cloud Drive</h1>
          <p className="text-slate-500 text-sm mt-1">High-performance centralized visual asset repository for design concepts, moodboards and CAD specifications.</p>
        </div>
        
        {/* Drive Info Badge */}
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs">
          <HardDrive className="w-4 h-4 text-luxury-600" />
          <div>
            <p className="font-semibold text-slate-800">14.8 GB of 100 GB used</p>
            <p className="text-[10px] text-slate-400">AWS S3 Glacier Storage Tier</p>
          </div>
        </div>
      </div>

      {/* Folders Layout Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-1 h-5 bg-luxury-600 rounded-full"></div>
            <h2 className="text-lg font-bold text-slate-900 font-display">Client Workspaces</h2>
          </div>
          <span className="text-xs text-slate-400 font-medium">Select a folder to reveal its architectural payloads</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {folders.map((folder) => {
            const isSelected = folder.id === selectedFolderId;
            return (
              <div
                key={folder.id}
                onClick={() => {
                  setSelectedFolderId(folder.id);
                  setUploadSuccess(false);
                }}
                className={`border rounded-2xl p-5 cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                  isSelected
                    ? "border-luxury-600 bg-luxury-50/10 shadow-md ring-1 ring-luxury-600"
                    : "border-slate-100 bg-white hover:border-slate-300 hover:shadow"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className={`p-3 rounded-xl transition-colors ${
                    isSelected ? "bg-luxury-600 text-white" : "bg-luxury-100 text-luxury-600 group-hover:bg-luxury-200"
                  }`}>
                    <Folder className="w-6 h-6 stroke-2" />
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                    isSelected ? "text-luxury-600 translate-x-1" : "text-slate-300 group-hover:text-slate-500"
                  }`} />
                </div>

                <div className="mt-4 space-y-1">
                  <h3 className="font-bold text-sm text-slate-900 font-display">{folder.clientName}</h3>
                  <p className="text-xs text-slate-500">{folder.projectName}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[10px] text-slate-400">
                  <span>Vault Folder Lock: AES-256</span>
                  <span className="font-semibold text-slate-700">{folder.files.length} design files</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Files Display & Drag & Drop Zone */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Files List */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold font-display text-slate-900">
                Files in {selectedFolder ? selectedFolder.clientName : "Selected Workspace"}
              </h3>
              <p className="text-xs text-slate-400">Double click or click the action button to access blueprints.</p>
            </div>
            <span className="text-xs text-luxury-700 bg-luxury-100 font-semibold px-2.5 py-1 rounded-full uppercase">
              {selectedFolder?.projectName}
            </span>
          </div>

          <div className="space-y-3">
            {selectedFolder?.files.length === 0 ? (
              <div className="text-center py-12 text-slate-400 border border-dashed border-slate-200 rounded-xl">
                <File className="w-10 h-10 stroke-1 mx-auto text-slate-300 mb-2" />
                <p className="text-xs">This folder is currently empty. Upload custom PPT or CAD drawings.</p>
              </div>
            ) : (
              selectedFolder?.files.map((file) => (
                <div 
                  key={file.id} 
                  className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:border-slate-300 hover:shadow-sm transition-all duration-300 bg-slate-50/20 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100">
                      {getFileIcon(file.type)}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-800 break-all pr-2">{file.name}</h4>
                      <div className="flex items-center gap-3 mt-1 text-[10px] font-mono text-slate-400">
                        <span>Size: {file.size}</span>
                        <span>•</span>
                        <span>Uploaded: {file.updatedAt}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => alert(`Downloading high-resolution original asset: "${file.name}" from AWS S3 Secure bucket.`)}
                      className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded transition-colors"
                      title="Download Asset"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => onDeleteFile(selectedFolderId, file.id)}
                      className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded transition-colors"
                      title="Delete Asset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: File Drag & Drop Ingestion Component */}
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">Upload New PPT</h3>
              <p className="text-xs text-slate-400 mt-1">Add drawings directly into the client folder workspace.</p>
            </div>

            {/* Drag and Drop Zone */}
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={triggerFileInput}
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[220px] ${
                dragActive
                  ? "border-luxury-600 bg-luxury-100/50"
                  : "border-slate-300 hover:border-luxury-600 hover:bg-white bg-slate-50/50"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".ppt,.pptx,.tiff,.pdf,.dwg,.jpg,.png"
                onChange={handleFileChange}
              />

              {isUploading ? (
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-luxury-50 flex items-center justify-center mx-auto">
                    <UploadCloud className="w-6 h-6 text-luxury-600 animate-bounce" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-800">Uploading File to S3 Bucket...</p>
                    <p className="text-[10px] text-slate-400">Verifying security signatures & metadata...</p>
                  </div>
                </div>
              ) : uploadSuccess ? (
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-800">Asset Ingestion Success!</p>
                    <p className="text-[10px] text-emerald-600">Saved synchronously inside {selectedFolder?.clientName}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto">
                    <UploadCloud className="w-6 h-6 text-slate-400" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-slate-700">Drag & drop files here</p>
                    <p className="text-[10px] text-slate-400">or click to browse local folders</p>
                  </div>
                  <div className="text-[9px] font-mono bg-white border border-slate-200 px-2 py-1 rounded text-slate-500 w-fit mx-auto">
                    Accepts: PPT, TIFF, PDF, DWG
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white border border-slate-100 rounded-xl p-3.5 flex gap-2.5 text-[11px] text-slate-500">
              <Info className="w-4.5 h-4.5 text-luxury-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">All CAD drawings and 3D TIFF design files undergo automated malware parsing before committing to the executive cloud storage tier.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
