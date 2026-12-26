
import { Directory, File, Paths } from "expo-file-system";
import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";

type PdfState = {
  url: string | null;
  localUri: string | null;
  hasError: boolean;
  viewerKey: number;
};

export const useEducationPdf = (url: string) => {
  const [state, setState] = useState<PdfState>({
    url: null,
    localUri: null,
    hasError: false,
    viewerKey: 0,
  });

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const viewerKey = Date.now();

      setState({
        url: null,
        localUri: null,
        hasError: false,
        viewerKey,
      });

      const downloadPdf = async () => {
        try {
          if (!url) {
            throw new Error("Missing PDF URL");
          }

          const directory = new Directory(Paths.cache, "pdfs");

          directory.create({
            idempotent: true,
            intermediates: true,
          });

          const nameFromUrl =
            url.split("/").pop()?.split("?")[0] || "document.pdf";

          const destination = new File(directory, nameFromUrl);

          const downloadedFile =
            destination.exists && destination.size > 0
              ? destination
              : await File.downloadFileAsync(url, destination, {
                  idempotent: true,
                });

          if (isActive) {
            setState({
              url,
              localUri: downloadedFile.uri,
              hasError: false,
              viewerKey,
            });
          }
        } catch {
          if (isActive) {
            setState({
              url,
              localUri: null,
              hasError: true,
              viewerKey,
            });
          }
        }
      };

      void downloadPdf();

      return () => {
        isActive = false;
      };
    }, [url])
  );

  return {
    loading: state.url !== url,
    localUri: state.url === url ? state.localUri : null,
    hasError: state.url === url && state.hasError,
    viewerKey: state.viewerKey,

    onError: () =>
      setState((current) =>
        current.url === url
          ? { ...current, hasError: true }
          : current
      ),
  };
};
