# upload Files or Imgs within Front-End with 
## in Next.js
### set up Environment
- create your account
- install  next-cloudinary package 
- get .env vars --> NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME , CLOUDINARY_API_SECRET   NEXT_PUBLIC_CLOUDINARY_API_KEY 

### Build Component
```ts
// UploadButton.tsx
"use client";

import { CldUploadButton, type CldUploadButtonProps } from "next-cloudinary";

function UploadButton(props: CldUploadButtonProps) {

  return <CldUploadButton
    uploadPreset="[your preset]"
      signatureEndpoint="/api/sign-cloudinary-params"
{...props} />;

}
// how to use --> just import it and give some some classe name and opt like 
/*
options={{
    resourceType: "auto",   // أو "raw" لو عايز تفرضها
    clientAllowedFormats: [type],
    maxFileSize: 5_000_000, // 2MB كفاية للنصوص
}}

*/
export default UploadButton;
```
`this is an Basic Component` and we need to connect it to our backend later except if you need it like any user can upload and get any result
`you must build this End Point`-->`sign-cloudinary-params`


### Build sign-cloudinary-params endPoint
```ts

//app/api/sign-cloudinary-params/route.ts

import { v2 as cloudinary } from "cloudinary";

// Config our cloudinary instance

cloudinary.config({

  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,

  api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,

  api_secret: process.env.CLOUDINARY_API_SECRET,

});

export async function POST(request: Request) {

  const body = await request.json();

  // Get the params to sign from the request body.

  // This is something that we don't need to worry about as it will come

  // from the upload widget

  const { paramsToSign } = body;

  // Get the signature with the api_sign_request method, passing the params to sign and the api secret

  const signature = cloudinary.utils.api_sign_request(

    paramsToSign,

    process.env.CLOUDINARY_API_SECRET as string

  );

  // Return the signature

  return Response.json({ signature });

}
```

### more connection

in UploadButton.tsx we should add onSuccess functions if we need to save our uploads url in our DB

```tsx
"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { CldUploadButton, type CldUploadButtonProps } from "next-cloudinary";
import { toast } from "sonner";

type Props = CldUploadButtonProps & {
  trackId: string;
  title: string;
  type: string;
};

function UploadButton({ trackId, title, type, ...rest }: Props) {
  const router = useRouter();
// added useRef to save our vars when change 
  // دايمًا بيحمل آخر قيم
  const latest = useRef({ trackId, title, type });
  latest.current = { trackId, title, type };

  return (
    <CldUploadButton
      uploadPreset="[your preset]"
      signatureEndpoint="/api/sign-cloudinary-params"
      {...rest}
      onSuccess={async (result) => {
        if (typeof result.info === "string" || !result.info) return;

        const { secure_url, public_id, resource_type, format, bytes } = result.info;

        // اقرأ من الـ ref مش من الـ props
        const { trackId, title, type } = latest.current;

        // connect it to your endPoint
        const res = await fetch("/api/files", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            url: secure_url,
            publicId: public_id,
            resourceType: resource_type,
            format,
            bytes,
            trackId,
            title,
            type,
          }),
        });

        if (!res.ok) {
          toast.error("Failed to upload file");
          console.error(await res.json());
          return;
        }
        toast.success("File uploaded successfully,please refresh page");
        router.refresh();

      }}
    />
  );
}

export default UploadButton;

```
#### example to extra endPoint
``` ts
// api/files/route.ts
import { prisma } from "@/lib/prisma";
import { verifyAuthToken } from "@/lib/user";

export  async function POST(request: Request) {
    try {
        const body = await request.json();
        const { type, title, url, trackId, } = body;
        if (!type || !title || !url || !trackId ) {
            return Response.json({ error: "Missing required fields" }, { status: 400 });
        }
        const verify = await verifyAuthToken()
        const userId=verify.user?.userId as string

        const existsResource = await prisma.resource.findUnique({
            where: {
                title_userId_trackId: {
                    title,
                    userId,
                    trackId
                }
            }
        });
        if (existsResource) {
            return Response.json({ error: "Resource already exists" }, { status: 400 });
        }
        // const resourceType = ;
        const resource = await prisma.resource.create({
            data: {
                type,
                title,
                url,
                trackId,
                userId
            }
        });
        return Response.json({ resource });


    } catch (error) {
        console.log(error);
    }
    // return Response.json({ data });
}

```


### CldImage
to present clouninary-uploaded imgs
```ts


// app/components/CldImage.tsx

"use client";

import { CldImage as CldImageDefault, CldImageProps } from "next-cloudinary";

const CldImage = (props: CldImageProps) => {

  return <CldImageDefault {...props} />;

};

export default CldImage;

```
