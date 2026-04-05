"use client"

import React, {useCallback, useState} from 'react'
import {useDropzone} from 'react-dropzone'
import { Button } from './ui/button'
import { cn, convertFileToUrl, getFileType } from '@/lib/utils'
import { FileUp, FileX, Timer, Upload, X } from 'lucide-react'
import Thumbnail from './Thumbnail'
import { MAX_FILE_SIZE } from '@/constants'
import { toast } from '@/hooks/use-toast'
import { uploadFile } from '@/lib/actions/file.actions'
import { usePathname } from 'next/navigation'
import Image from 'next/image'

interface Props {
    ownerId: string,
    accountId: string,
    className?: string
}

const FileUploader = ({ownerId, accountId, className} : Props) => {
    const path = usePathname()
    const [files, setFiles] = useState<File[]>([])

    const handleRemove = (e : React.MouseEvent<SVGSVGElement, MouseEvent>, fileName: string) => {
        e.stopPropagation()
        setFiles((prev) => prev.filter((file) => file.name !== fileName))
    }

    const onDrop = useCallback( async(acceptedFiles: File[]) => {
        setFiles(acceptedFiles)

        const uploadPromises = acceptedFiles.map( async(file) => {
            if(file.size > MAX_FILE_SIZE){
                setFiles((prevFiles) => prevFiles.filter((f) => f.name !== file.name))

                return toast({
                    description: (
                        <p className='body-2 text-white'>
                            <span className=' font-semibold'>
                                {file.name}
                            </span> is too larger. Max file size is 50MB.
                        </p>
                    ), className: "error-toast"
                })
            }

            return uploadFile({ownerId, accountId, file, path})
                .then((uploadedFile) => {
                    if(uploadedFile){
                        setFiles((prev) => prev.filter((f) => f.name !== file.name))
                    }
                })
        })

        await Promise.all(uploadPromises)
    }, [ownerId, accountId,path])

    const {getRootProps, getInputProps} = useDropzone({onDrop})

    return (
        <div {...getRootProps()} className='cursor-pointer'>
        <input {...getInputProps()} />
        <Button type='button' className={cn("uploader-button",className)}>
            <Upload size={20}/>
            {" "}
            <p>Upload</p>
        </Button>
        {files.length > 0 && (
            <ul className='uploader-preview-list'>
                <h4 className="h4 text-light-100">
                    Uploading
                </h4>

                {files.map((file,index) => {
                    const {type, extension} = getFileType(file.name)

                    return(
                        <li key={`${file.name}-${index}`} className='uploader-preview-item'>

                            <div className=' flex items-center gap-3'>
                                <Thumbnail type={type} extension={extension} url={convertFileToUrl(file)}/>

                                <div className='preview-item-name'>
                                    {file.name}
                                    <Image
                                        src="/assets/icons/file-loader.gif"
                                        width={80}
                                        height={26}
                                        alt="Loader"
                                    />
                                </div>
                            </div>

                            <X size={24} onClick={(e) => handleRemove(e,file.name)}/>
                        </li>
                    )
                })}
            </ul>
        )}
        
    </div>
  )
}

export default FileUploader