import Head from "next/head";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  Description,
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { setCookie } from "../functions/setCookie";

export default function Home() {
  const router = useRouter();
  const [editedCookieString, setEditedCookieString] = useState(null);
  const [modalIsOpen, setIsOpen] = useState(false);

  const queryCookie = Array.isArray(router.query.cookie)
    ? router.query.cookie[0]
    : router.query.cookie;
  const cookieString =
    editedCookieString ?? (queryCookie ? stripQuotes(queryCookie) : "");
  const cookieArray = cookieString
    ? cookieString.split("; ").map((current) => {
        const [name, value] = current.split("=");

        return {
          name,
          value: decodeURIComponent(value),
        };
      })
    : [];

  function openModal() {
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }

  useEffect(() => {
    // set an example cookie
    setCookie("bootpack", "awesome", 30);
  }, []);

  const cookieStringSetter = (event) => {
    setEditedCookieString(stripQuotes(event.target.value));
  };

  return (
    <div className="py-2 min-h-screen">
      <Head>
        <title>
          Cookie Parser is an easy way to understand your browser cookies
        </title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://cookie-parser.michaelbonner.dev/" />
        <meta
          name="theme-color"
          content="#005d8f"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#030712"
          media="(prefers-color-scheme: dark)"
        />
        <meta
          name="description"
          content="A little tool to parse a cookie string and figure out what they mean"
        />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta
          property="og:url"
          content="https://cookie-parser.michaelbonner.dev/"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Cookie Parser is an easy way to understand your browser cookies"
        />
        <meta
          property="og:description"
          content="A little tool to parse a cookie string and figure out what they mean"
        />
        <meta
          property="og:image"
          content="https://cookie-parser.michaelbonner.dev/og-image.png"
        />
      </Head>

      <Dialog
        open={modalIsOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        <DialogBackdrop className="fixed inset-0 bg-black/30 dark:bg-black/70" />
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <DialogPanel className="max-w-3xl space-y-4 border bg-white p-12 rounded-lg relative dark:border-transparent dark:bg-gray-900 dark:text-gray-100 dark:inset-ring dark:inset-ring-white/10">
            <DialogTitle className="font-bold text-gray-900 dark:text-white">
              How to get cookies
            </DialogTitle>
            <Description className="text-gray-700 dark:text-gray-300">
              Here&apos;s a video of me getting the contents of
              `document.cookie` from the developer tools console.
            </Description>
            <button
              className="absolute top-0 right-2 py-2 px-4 text-red-800 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
              onClick={closeModal}
              aria-label="Close"
            >
              X
            </button>
            <div className="flex overflow-auto flex-col gap-4 justify-center items-center mx-auto w-full max-w-5xl h-full">
              <iframe
                className="w-full bg-gray-200 dark:bg-gray-800 aspect-16/9"
                src="https://www.youtube.com/embed/AJIEl0Sqs3c?si=ENHOaj1SyA1HZQIZ"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </DialogPanel>
        </div>
      </Dialog>

      <main className="flex flex-col flex-1 justify-center items-center px-8 w-full text-center md:px-20">
        <h1 className="mt-12 text-6xl font-bold text-gray-900 dark:text-white">
          Cookie Parser
        </h1>
        <p className="mt-8 max-w-2xl text-gray-700 dark:text-gray-300">
          Just drop in what you got from{" "}
          <code className="py-1 px-2 bg-sky-50 rounded-md dark:bg-sky-950/60 dark:text-sky-200 dark:inset-ring dark:inset-ring-sky-400/20">
            document.cookie
          </code>{" "}
          and we&apos;ll tell you what cookies are present. Or if you&apos;d
          prefer, include the cookie string in the URL as a query parameter (
          <a
            className="text-sky-600 underline dark:text-sky-400 dark:hover:text-sky-300"
            href={`https://cookie-parser.michaelbonner.dev/?cookie="bootpack=awesome; you=also awesome"`}
            rel="noreferrer"
            target="_blank"
          >
            like this
          </a>
          ). We never store any of this data (go ahead and check the network tab
          in the dev tools).
        </p>
        <p className="mt-2 max-w-xl">
          <button
            className="text-sky-600 underline dark:text-sky-400 dark:hover:text-sky-300"
            onClick={openModal}
          >
            Need help?
          </button>
        </p>

        <div
          className="mt-16 w-full overflow-hidden rounded-lg border border-gray-200 md:flex md:justify-between md:items-stretch dark:border-transparent dark:bg-gray-900 dark:inset-ring dark:inset-ring-white/5"
          style={{ minHeight: "50vh" }}
        >
          <div className="bg-gray-50 rounded-t-lg md:w-1/3 md:rounded-l-lg md:rounded-tr-none dark:bg-gray-950/40">
            <textarea
              className="overflow-scroll py-4 px-8 w-full h-full bg-gray-50 rounded-sm border-0 border-r border-gray-100 focus:border-sky-600 focus:ring-sky-600 focus:ring-inset dark:bg-transparent dark:text-gray-100 dark:placeholder:text-gray-500 dark:border-b dark:border-r-0 md:dark:border-b-0 md:dark:border-r dark:border-white/5 dark:focus:border-sky-400 dark:focus:ring-sky-400"
              name="cookieString"
              onChange={(event) => cookieStringSetter(event)}
              placeholder="Add your cookie string here..."
              style={{ minHeight: "300px" }}
              value={cookieString}
            />
          </div>

          <div className="col-span-2 py-4 px-8 my-8 w-full md:w-2/3">
            {cookieArray.length ? (
              <div>
                {cookieArray.map((cookie, index) => {
                  return (
                    <div
                      className="grid grid-cols-2 gap-x-4 py-2 text-lg"
                      key={index}
                    >
                      <dt className="font-light text-right break-all">
                        <a
                          className="text-sky-600 underline dark:text-sky-400 dark:hover:text-sky-300"
                          href={`https://cookiedatabase.org/?s=${cookie.name}`}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {cookie.name}
                        </a>
                      </dt>
                      <dd className="font-medium text-left break-all text-gray-900 dark:text-gray-100">
                        {cookie.value}
                      </dd>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div
                className="flex justify-center items-center w-full italic font-light text-gray-500 dark:text-gray-400"
                style={{ minHeight: "300px" }}
              >
                <span className="md:hidden">
                  &uarr; Enter your cookie string above
                </span>
                <span className="hidden md:block">
                  &larr; Enter your cookie string in the box on the left
                </span>
              </div>
            )}
          </div>
        </div>

        <p className="mt-8 max-w-2xl text-sm text-gray-700 dark:text-gray-400">
          Tip: Navigate to a website to test and run{" "}
          <code className="py-1 px-1 bg-sky-50 rounded-md dark:bg-sky-950/60 dark:text-sky-200 dark:inset-ring dark:inset-ring-sky-400/20">
            window.copy(document.cookie)
          </code>
          . This will copy the cookie string to your clipboard. Note: This will
          only copy cookies available to javascript (HTTP only and secure
          cookies will be omitted).
        </p>
      </main>

      <footer className="mx-auto max-w-lg font-light text-center text-gray-700 dark:text-gray-400">
        <a
          className="flex justify-center items-center pt-10 space-x-2 w-full"
          href="https://bootpackdigital.com/?utm_source=cookie-parser"
        >
          <Image
            src="/bootpack-horizontal.svg"
            alt="Bootpack Digital"
            width="300"
            height="90"
            className="dark:hidden"
          />
          <Image
            src="/bootpack-horizontal-dark.svg"
            alt="Bootpack Digital"
            width="300"
            height="90"
            className="hidden dark:block"
          />
        </a>
        <p className="block mt-4">
          <a
            className="text-sky-600 underline dark:text-sky-400 dark:hover:text-sky-300"
            href="https://bootpackdigital.com/?utm_source=cookie-parser"
          >
            Check out our custom web design, web development, software, and
            mobile apps at Bootpack Digital
          </a>
        </p>
        <p className="block mt-2">
          <span className="text-sm">&copy;</span>
          2021-{new Date().getFullYear()}{" "}
          <a
            className="hover:underline underline-offset-2 dark:hover:text-gray-200"
            href="https://bootpackdigital.com/?utm_source=cookie-parser"
          >
            Bootpack Digital
          </a>
        </p>
      </footer>
    </div>
  );
}

function stripQuotes(value) {
  if (value.startsWith('"') && value.endsWith('"')) {
    return value.slice(1, -1);
  }

  return value;
}
