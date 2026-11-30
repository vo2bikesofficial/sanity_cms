import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {DuplicateBicycleAction} from './actions/duplicateBicycleAction'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'productscms',

  projectId: 'lkeuttht',
  dataset: 'trial',

  plugins: [
    structureTool({
      structure: (S, context) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Inspection standard')
              .id('inspectionStandard')
              .child(
                S.document()
                  .schemaType('inspectionStandard')
                  .documentId('inspectionStandard'),
              ),
            // Drag bikes up/down here; the storefront reads the same order.
            orderableDocumentListDeskItem({
              type: 'bicycle',
              title: 'Bicycles',
              S,
              context,
            }),
            ...S.documentTypeListItems().filter(
              (item) => !['inspectionStandard', 'bicycle'].includes(item.getId()),
            ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    actions: (previousActions, {schemaType}) =>
      schemaType === 'bicycle'
        ? previousActions.map((action) =>
            action.action === 'duplicate' ? DuplicateBicycleAction : action,
          )
        : previousActions,
  },
})
