import type React from "react";
import NoImage from "../../images/no_image.jpg";
import {
  ActionButton,
  ActionLinkButton,
  Actions,
  Message,
  Title,
  Wrapper,
} from "./styles";

interface ErrorViewProps {
  message?: string;
}

function ErrorView({
  message = "Something went wrong.",
}: ErrorViewProps): React.JSX.Element {
  return (
    <Wrapper role="alert">
      <Title>Oops!</Title>
      <Message>{message}</Message>
      <img src={NoImage} alt="" width={200} />
      <Actions>
        <ActionButton
          type="button"
          onClick={() => {
            window.location.reload();
          }}
        >
          Try Again
        </ActionButton>
        <ActionLinkButton to="/">Go Home</ActionLinkButton>
      </Actions>
    </Wrapper>
  );
}

export default ErrorView;
