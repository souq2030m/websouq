import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";



export default function Icon() {

  return new ImageResponse(

    (

      <div

        style={{

          width: "100%",

          height: "100%",

          display: "flex",

          alignItems: "center",

          justifyContent: "center",

          borderRadius: 18,

          background: "linear-gradient(135deg, #0a4a58, #1a9aa3)",

        }}

      >

        <div

          style={{

            color: "#f3fbf9",

            fontSize: 34,

            fontWeight: 800,

            fontFamily: "system-ui",

          }}

        >

          س

        </div>

      </div>

    ),

    { ...size },

  );

}
