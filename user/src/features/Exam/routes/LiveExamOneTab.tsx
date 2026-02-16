import { Layout } from '@eduPlatform/components/Elements';
import { LiveExam } from './LiveExam';
import { withOneTabEnforcer } from 'react-one-tab-enforcer';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { MutlipleTab } from '@eduPlatform/components/ErrorPage/MultipleTab';

const LiveExamOneTab = () => {
  return (
    <Layout>
      <LiveExam />
    </Layout>
  );
};

export default withOneTabEnforcer({
  appName: ROUTES.PROTECTED.generateFullPath('LIVE_EXAM'),
  OnlyOneTabComponent: MutlipleTab,
})(LiveExamOneTab);
