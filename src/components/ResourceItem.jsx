const ResourceItem = ({ resource, userRole }) => {
  const roles = ["Viewer", "Editor", "Admin"];
  const hasAccess =
    roles.indexOf(userRole) >= roles.indexOf(resource.minRoleRequired);

  return (
    <li>
      {resource.name}
      {!hasAccess && "🔒"}
    </li>
  );
};

export default ResourceItem;
