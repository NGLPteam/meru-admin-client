import { useTranslation } from "react-i18next";

interface Props {
  error?: unknown;
}

const ErrorFallback = ({ error }: Props) => {
  const { t } = useTranslation();
  const message = error instanceof Error ? error.message : undefined;

  return (
    <div role="alert">{t("messages.error_message", { error: message })}</div>
  );
};

export default ErrorFallback;
