import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const title = (searchParams.get("title") || "DevRob").slice(0, 100);
  const description = (searchParams.get("description") || "Your product store").slice(0, 200);
  const image = searchParams.get("image");
  const price = searchParams.get("price");

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          backgroundColor: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        {image && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "400px",
              height: "100%",
              backgroundColor: "#ffffff",
              padding: "40px",
            }}
          >
            <img
              src={image}
              style={{
                maxWidth: "320px",
                maxHeight: "500px",
                objectFit: "contain",
              }}
            />
          </div>
        )}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flex: 1,
            padding: "60px",
          }}
        >
          <h1
            style={{
              fontSize: image ? "48px" : "60px",
              fontWeight: "bold",
              color: "#18181b",
              marginBottom: "20px",
              lineHeight: 1.2,
            }}
          >
            {title}
          </h1>
          {price && (
            <p
              style={{
                fontSize: "36px",
                fontWeight: "bold",
                color: "#18181b",
                marginBottom: "20px",
              }}
            >
              ${price}
            </p>
          )}
          <p
            style={{
              fontSize: "20px",
              color: "#52525b",
              lineHeight: 1.4,
            }}
          >
            {description}
          </p>
          <div
            style={{
              marginTop: "auto",
              fontSize: "20px",
              color: "#71717a",
            }}
          >
            DevRob
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
