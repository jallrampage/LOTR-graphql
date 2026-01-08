import { readdirSync } from 'fs';
import path from 'path';

const filesInDirectory = ({
  dir,
  filesNames = [],
  extension = null,
}: {
  dir: string;
  filesNames?: string[];
  extension: string | null;
}) => {
  const files = readdirSync(dir, { withFileTypes: true });
  for (const file of files) {
    if (file.isDirectory()) {
      filesNames.push(
        ...filesInDirectory({
          dir: path.join(file.path, file.name),
          filesNames: [],
          extension,
        }),
      );
    } else if (!extension || file.name.includes(extension)) {
      filesNames.push(path.join(dir, file.name));
    }
  }
  return filesNames;
};

export function loadResolvers(path: string) {
  const resolverFiles = filesInDirectory({
    dir: __dirname + `/${path}/graphql/`,
    extension: 'resolver',
  });
  return resolverFiles.map((filesname: string) => require(filesname));
}
