/**
 * Generates and renders a React component dynamically with props based on provided parameters.
 * Used in institution profiles for displaying dynamic content according to headers from backend.
 * @param Component The React component to render.
 * @param key A string key used to generate prop names based on camelCase transformation.
 * @param props consists of data to be provided as props to component.
 * @param sectionTitle Optional string(badge in section heading).
 * Example return format: <Component propsData={data} id={code}/>
 */

export const GenerateComponent = (
  Component: React.ElementType,
  key: string,
  props?: unknown,
  sectionTitle?: string,
  passExactProps?: boolean,
): JSX.Element => {
  const propsName = key.replace(/_.{1}/g, (match) => match[1].toUpperCase());
  const componentTitle = sectionTitle ? { sectionTitle: sectionTitle } : {};
  if (props && passExactProps) {
    return <Component {...{ [propsName]: props }} {...componentTitle} />;
  }
  if (
    props &&
    typeof props === 'object' &&
    'code' in props &&
    'site_header_content' in props
  ) {
    const { code, site_header_content, ...rest } = props;
    const propsObject = {
      [propsName]:
        Object.keys(rest).length <= 1
          ? rest[Object.keys(rest)[0] as keyof typeof rest]
          : rest,
    };
    return (
      <Component
        {...propsObject}
        {...componentTitle}
        siteHeaderContent={site_header_content}
        id={code}
      />
    );
  }
  return <Component />;
};
