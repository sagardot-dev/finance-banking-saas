import { Button } from "@/components/ui/button";
import { UploadIcon } from "lucide-react";
import {useCSVReader} from 'react-papaparse';

interface Props {
    onUpload: (results: any)=> void
}


import React from 'react'

export const UploadButton = ({onUpload}: Props) => {

    const {CSVReader} = useCSVReader();
  return (
    <div >
        <CSVReader>
            {({ getRootProps }: any)=> (
                <Button
                size={'sm'}
                className="w-full lg:w-auto"
                {...getRootProps()}
                >
                <UploadIcon className=" size-4 mr-2"/>
                Import
                </Button>
            )}
        </CSVReader>
    </div>
  )
}

