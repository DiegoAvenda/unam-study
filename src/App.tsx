import { Title } from '@solidjs/meta';
import { Errored, Loading } from 'solid-js';

import AppShell from './components/AppShell';
import PageLoader, { FatalError } from './components/PageLoader';
import { Router } from './router';
import './App.css';

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>Acierto UNAM · Prepárate para el Concurso de Selección</Title>
          <Errored
            fallback={(error, reset) => (
              <FatalError
                message={String(error())}
                onRetry={() => reset()}
              />
            )}
          >
            <Loading fallback={<PageLoader />}>
              <AppShell>{props.children}</AppShell>
            </Loading>
          </Errored>
        </>
      )}
    </Router>
  );
}
